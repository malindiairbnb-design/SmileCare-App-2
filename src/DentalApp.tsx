import React, { useState, useEffect } from 'react';
import { Calendar, Bell, BookOpen, Heart, Smile, AlertCircle, CheckCircle, Users, Globe, MapPin, Clock, Award, TrendingUp, ChevronRight, GraduationCap, Phone, Navigation, ExternalLink, Share2, Baby, User, Settings, Activity, Coffee, Cigarette, Droplet, Shield, Sparkles, Wrench, Info, Plus, X, Edit } from 'lucide-react';

export default function SmileCareApp() {
  const [activeTab, setActiveTab] = useState('home');
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [brushingStreak, setBrushingStreak] = useState(0);
  const [totalBrushes, setTotalBrushes] = useState(0);
  const [userData, setUserData] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [selectedGuide, setSelectedGuide] = useState(null);
  const [brushingHistory, setBrushingHistory] = useState({});
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [morningTime, setMorningTime] = useState('08:00');
  const [eveningTime, setEveningTime] = useState('20:00');
  const [userCountry, setUserCountry] = useState('Kenya');
  const [showShareMessage, setShowShareMessage] = useState(false);
  const [children, setChildren] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [conditions, setConditions] = useState([]);
  const [procedures, setProcedures] = useState([]);
  const [selectedProcedure, setSelectedProcedure] = useState(null);

  useEffect(() => {
    loadUserData();
    loadUserProfile();
    requestNotificationPermission();
    detectUserLocation();
  }, []);

  useEffect(() => {
    if (userData) {
      saveUserData();
    }
  }, [brushingStreak, totalBrushes, brushingHistory, morningTime, eveningTime, userData]);

  const detectUserLocation = async () => {
    try {
      const response = await fetch('https://ipapi.co/json/');
      const data = await response.json();
      setUserCountry(data.country_name || 'Kenya');
    } catch (error) {
      setUserCountry('Kenya');
    }
  };

  const loadUserData = async () => {
    try {
      const result = await window.storage.get('smilecare_user_data');
      if (result) {
        const data = JSON.parse(result.value);
        setBrushingStreak(data.streak || 0);
        setTotalBrushes(data.totalBrushes || 0);
        setBrushingHistory(data.history || {});
        setMorningTime(data.morningTime || '08:00');
        setEveningTime(data.eveningTime || '20:00');
        setAppointments(data.appointments || []);
        setConditions(data.conditions || []);
        setUserData(data);
      } else {
        setUserData({});
      }
    } catch (error) {
      setUserData({});
    }
  };

  const loadUserProfile = async () => {
    try {
      const result = await window.storage.get('smilecare_profile');
      if (result) {
        const profile = JSON.parse(result.value);
        setUserProfile(profile);
        setChildren(profile.children || []);
      } else {
        setShowOnboarding(true);
      }
    } catch (error) {
      setShowOnboarding(true);
    }
  };

  const saveUserData = async () => {
    const data = {
      streak: brushingStreak,
      totalBrushes: totalBrushes,
      history: brushingHistory,
      morningTime: morningTime,
      eveningTime: eveningTime,
      appointments: appointments,
      conditions: conditions,
      lastUpdated: new Date().toISOString()
    };
    try {
      await window.storage.set('smilecare_user_data', JSON.stringify(data));
    } catch (error) {
      console.error('Error saving data:', error);
    }
  };

  const saveUserProfile = async (profile) => {
    try {
      await window.storage.set('smilecare_profile', JSON.stringify(profile));
      setUserProfile(profile);
      setChildren(profile.children || []);
    } catch (error) {
      console.error('Error saving profile:', error);
    }
  };

  const requestNotificationPermission = () => {
    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
      setNotificationsEnabled(true);
    }
  };

  const enableNotifications = async () => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        setNotificationsEnabled(true);
      }
    }
  };

  const markBrushingComplete = (timeOfDay) => {
    const today = new Date().toISOString().split('T')[0];
    const newHistory = { ...brushingHistory };
    
    if (!newHistory[today]) {
      newHistory[today] = { morning: false, evening: false };
    }
    
    newHistory[today][timeOfDay] = true;
    setBrushingHistory(newHistory);
    setTotalBrushes(totalBrushes + 1);
    
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    const bothToday = newHistory[today].morning && newHistory[today].evening;
    const bothYesterday = newHistory[yesterday] && newHistory[yesterday].morning && newHistory[yesterday].evening;
    
    if (bothToday && (bothYesterday || brushingStreak === 0)) {
      setBrushingStreak(brushingStreak + 1);
    }
  };

  const shareProgress = () => {
    setShowShareMessage(true);
    setTimeout(() => setShowShareMessage(false), 3000);
  };

  const getTodayStatus = () => {
    const today = new Date().toISOString().split('T')[0];
    return brushingHistory[today] || { morning: false, evening: false };
  };

  const getWeekProgress = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date(Date.now() - i * 86400000).toISOString().split('T')[0];
      const dayData = brushingHistory[date];
      days.push({
        day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][new Date(date).getDay()],
        completed: dayData && dayData.morning && dayData.evening
      });
    }
    return days;
  };

  const calculateAge = (birthDate) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  const getAgeInMonths = (birthDate) => {
    const today = new Date();
    const birth = new Date(birthDate);
    const months = (today.getFullYear() - birth.getFullYear()) * 12 + today.getMonth() - birth.getMonth();
    return months;
  };

  const dentalProceduresData = {
    'Dental Filling': {
      category: 'Restorative',
      duration: '30-60 minutes',
      icon: '🦷',
      before: {
        title: 'Before Your Filling',
        tips: [
          'Eat a meal before appointment (mouth will be numb after)',
          'Brush and floss thoroughly',
          'Avoid alcohol 24 hours before',
          'Take prescribed antibiotics if given',
          'Arrange transport if receiving sedation'
        ],
        expectations: 'Local anesthesia will numb the area. You may feel pressure but no pain during the procedure.'
      },
      after: {
        title: 'After Your Filling',
        immediate: [
          'Avoid eating until numbness wears off (2-3 hours)',
          'Start with soft foods',
          'Avoid very hot or cold foods for 24 hours',
          'Take pain relievers if needed',
          'Avoid chewing on filling side for 24 hours'
        ],
        ongoing: [
          'Brush gently around filled tooth',
          'Floss carefully to avoid dislodging filling',
          'Avoid hard, sticky, or chewy foods',
          'Slight sensitivity is normal for 1-2 weeks',
          'Contact dentist if severe pain or filling falls out'
        ],
        warning: 'Call dentist if: Severe pain after 2 days, filling feels too high, persistent sensitivity after 2 weeks'
      },
      nextVisit: { months: 6, reason: 'Regular checkup to monitor filling' }
    },
    'Root Canal': {
      category: 'Restorative',
      duration: '60-90 minutes',
      icon: '🔧',
      before: {
        title: 'Before Your Root Canal',
        tips: [
          'Take prescribed antibiotics as directed',
          'Eat a good meal beforehand',
          'Take over-the-counter pain reliever 1 hour before',
          'Get plenty of rest the night before',
          'Arrange someone to drive you home'
        ],
        expectations: 'You will receive local anesthesia. Multiple visits may be needed for back teeth. Expect 1-2 hours per session.'
      },
      after: {
        title: 'After Your Root Canal',
        immediate: [
          'Avoid eating for 2-3 hours until numbness subsides',
          'Take prescribed pain medication as directed',
          'Apply ice pack for 15 minutes to reduce swelling',
          'Eat soft foods for first 24 hours',
          'Sleep with head elevated'
        ],
        ongoing: [
          'Avoid chewing on treated tooth until permanent filling/crown',
          'Take full course of antibiotics',
          'Rinse with warm salt water 2-3 times daily',
          'Brush and floss gently around area',
          'Pain should decrease each day - peak discomfort is first 2-3 days'
        ],
        warning: 'Call dentist if: Severe pain not relieved by medication, visible swelling increasing after 2 days, allergic reaction to medication, temporary filling falls out'
      },
      nextVisit: { weeks: 2, reason: 'Follow-up to place permanent crown' }
    },
    'Tooth Extraction': {
      category: 'Surgical',
      duration: '20-40 minutes',
      icon: '🩹',
      before: {
        title: 'Before Your Extraction',
        tips: [
          'Eat a good meal 1-2 hours before',
          'Take prescribed antibiotics if given',
          'Wear comfortable, loose clothing',
          'Arrange transportation home',
          'Discuss sedation options with dentist'
        ],
        expectations: 'Area will be numbed. You may feel pressure but no pain. Surgical extractions may require stitches.'
      },
      after: {
        title: 'After Your Extraction',
        immediate: [
          'Bite on gauze pad for 30-45 minutes',
          'Apply ice pack for 10 minutes on, 10 minutes off',
          'Rest for remainder of day',
          'Do NOT smoke for 72 hours (prevents dry socket)',
          'Do NOT use straw for 24 hours',
          'Do NOT spit forcefully - let saliva drain into tissue'
        ],
        ongoing: [
          'Eat soft, cool foods (yogurt, pudding, mashed potatoes)',
          'Avoid hot liquids for 24 hours',
          'Start gentle salt water rinses after 24 hours (1 tsp salt in 8oz water)',
          'Take prescribed pain medication as directed',
          'Slight bleeding is normal for 24 hours',
          'Sleep with head elevated',
          'Avoid strenuous activity for 48-72 hours'
        ],
        warning: 'Call dentist immediately if: Severe pain after 3 days (possible dry socket), excessive bleeding that won\'t stop, fever over 101°F, difficulty swallowing or breathing, severe swelling after 2-3 days'
      },
      nextVisit: { days: 7, reason: 'Check healing and remove stitches if applicable' }
    },
    'Dental Crown': {
      category: 'Restorative',
      duration: '2 visits, 60-90 min each',
      icon: '👑',
      before: {
        title: 'Before Your Crown',
        tips: [
          'Maintain good oral hygiene leading up to appointment',
          'Eat before first appointment',
          'Discuss material options with dentist (porcelain, metal, ceramic)',
          'Plan for temporary crown period (1-2 weeks)',
          'Avoid scheduling important events during temporary crown period'
        ],
        expectations: 'First visit: Tooth preparation and temporary crown placement. Second visit: Permanent crown placement after 1-2 weeks.'
      },
      after: {
        title: 'After Your Crown',
        immediate: [
          'With temporary crown: Avoid sticky, hard foods',
          'Chew on opposite side',
          'Avoid flossing around temporary (or floss carefully)',
          'Temporary crown sensitivity is normal',
          'Contact dentist if temporary crown falls off'
        ],
        ongoing: [
          'After permanent crown: Slight sensitivity for few weeks is normal',
          'Brush and floss normally after permanent crown',
          'Avoid chewing ice or hard objects',
          'Use desensitizing toothpaste if needed',
          'Crown should feel like natural tooth'
        ],
        warning: 'Call dentist if: Crown feels too high or uncomfortable after 1 week, persistent pain when biting, crown becomes loose or falls off, gum around crown is red, swollen, or bleeding'
      },
      nextVisit: { weeks: 2, reason: 'Place permanent crown (after first visit)' }
    },
    'Teeth Whitening': {
      category: 'Cosmetic',
      duration: '60-90 minutes',
      icon: '✨',
      before: {
        title: 'Before Teeth Whitening',
        tips: [
          'Get professional cleaning 1-2 weeks before',
          'Address any cavities or gum disease first',
          'Understand existing dental work won\'t whiten',
          'Take "before" photos',
          'Avoid staining foods 24 hours before'
        ],
        expectations: 'Professional whitening may cause temporary sensitivity. Results typically last 1-3 years with proper care.'
      },
      after: {
        title: 'After Teeth Whitening',
        immediate: [
          'Avoid dark-colored foods for 48 hours (coffee, tea, red wine, berries)',
          'Avoid acidic foods and drinks',
          'No smoking for 48 hours',
          'Use desensitizing toothpaste if sensitivity occurs',
          'Avoid very hot or cold foods if sensitive'
        ],
        ongoing: [
          'Maintain good oral hygiene',
          'Use whitening toothpaste 1-2 times weekly',
          'Avoid excessive staining foods/drinks',
          'Use straw for dark beverages',
          'Touch-up treatments every 6-12 months',
          'Sensitivity should resolve within few days'
        ],
        warning: 'Call dentist if: Severe sensitivity lasting more than 3 days, gum irritation or burns, uneven coloring, extreme tooth pain'
      },
      nextVisit: { months: 6, reason: 'Evaluate results and discuss touch-up' }
    },
    'Dental Implant': {
      category: 'Surgical',
      duration: 'Multiple visits over 3-6 months',
      icon: '🦴',
      before: {
        title: 'Before Your Implant',
        tips: [
          'Get full health evaluation including X-rays',
          'Inform dentist of all medications',
          'May need bone graft first (adds 3-6 months)',
          'Quit smoking at least 2 weeks before',
          'Arrange time off work (2-3 days)',
          'Prepare soft food diet for recovery'
        ],
        expectations: 'Surgery typically takes 1-2 hours per implant. Implant must integrate with bone (3-6 months) before crown placement.'
      },
      after: {
        title: 'After Your Implant',
        immediate: [
          'Bite on gauze for 30 minutes',
          'Apply ice pack for first 24 hours',
          'Take prescribed antibiotics and pain medication',
          'Eat only soft, cool foods for first week',
          'No smoking for at least 2 weeks',
          'Rest for 48 hours - avoid exercise'
        ],
        ongoing: [
          'Keep area clean but gentle for first week',
          'Use prescribed mouthwash',
          'Avoid chewing on implant side during healing',
          'Salt water rinses after 24 hours',
          'Attend all follow-up appointments',
          'Swelling peaks at 48-72 hours then decreases',
          'Full healing takes 3-6 months'
        ],
        warning: 'Call dentist immediately if: Implant feels loose, severe pain not relieved by medication, excessive bleeding, fever over 101°F, pus or foul odor, numbness lasting more than 8 hours'
      },
      nextVisit: { weeks: 2, reason: 'Check healing and remove stitches' }
    },
    'Dental Bridge': {
      category: 'Restorative',
      duration: '2 visits, 60-90 min each',
      icon: '🌉',
      before: {
        title: 'Before Your Bridge',
        tips: [
          'Adjacent teeth must be healthy enough to support bridge',
          'Understand procedure requires altering healthy teeth',
          'Discuss material options',
          'Plan for temporary bridge period',
          'Good oral hygiene essential for success'
        ],
        expectations: 'Adjacent teeth will be prepared to support bridge. Temporary bridge worn for 2-3 weeks while permanent is made.'
      },
      after: {
        title: 'After Your Bridge',
        immediate: [
          'With temporary: Avoid sticky, chewy foods',
          'Chew on opposite side',
          'Brush carefully around temporary',
          'Avoid flossing around temporary or use floss threader',
          'Contact dentist if temporary comes loose'
        ],
        ongoing: [
          'After permanent bridge: Clean under bridge daily with floss threader',
          'Use water flosser for hard-to-reach areas',
          'Brush at least twice daily',
          'Avoid hard, sticky foods',
          'Sensitivity should resolve in 1-2 weeks',
          'Bridge can last 5-15 years with proper care'
        ],
        warning: 'Call dentist if: Bridge feels loose, persistent pain when chewing, food constantly getting stuck, bad odor from bridge area, gums bleeding around bridge'
      },
      nextVisit: { weeks: 2, reason: 'Place permanent bridge and check fit' }
    },
    'Scaling & Root Planing': {
      category: 'Periodontal',
      duration: '1-2 hours per quadrant',
      icon: '🪥',
      before: {
        title: 'Before Deep Cleaning',
        tips: [
          'May require local anesthesia',
          'Usually done in 1-4 appointments',
          'Take prescribed antibiotics if given',
          'Eat before appointment',
          'Plan for some discomfort after'
        ],
        expectations: 'Deep cleaning below gumline to remove tartar and smooth root surfaces. Essential for treating gum disease.'
      },
      after: {
        title: 'After Deep Cleaning',
        immediate: [
          'Gums may bleed slightly for few days',
          'Avoid hot or spicy foods for 24 hours',
          'Rinse with warm salt water',
          'Take over-the-counter pain reliever',
          'Avoid hard, crunchy foods for 48 hours'
        ],
        ongoing: [
          'Brush gently with soft-bristled brush',
          'Use prescribed antimicrobial mouthwash',
          'Floss daily once bleeding stops',
          'Sensitivity may last 5-7 days',
          'Teeth may feel different as gums heal',
          'More frequent cleanings needed (every 3-4 months)'
        ],
        warning: 'Call dentist if: Excessive bleeding lasting more than 3 days, severe pain not relieved by medication, fever, pus from gums, increased swelling after 3 days'
      },
      nextVisit: { months: 3, reason: 'Periodontal maintenance cleaning' }
    },
    'Wisdom Teeth Removal': {
      category: 'Surgical',
      duration: '45 minutes - 2 hours',
      icon: '🦷',
      before: {
        title: 'Before Wisdom Teeth Removal',
        tips: [
          'Arrange someone to drive you home',
          'Fast if receiving general anesthesia (8 hours)',
          'Wear loose, comfortable clothing',
          'Prepare recovery area at home',
          'Stock up on soft foods and ice packs',
          'Fill prescriptions in advance'
        ],
        expectations: 'Removal of 1-4 teeth. May require stitches. Recovery typically 3-7 days.'
      },
      after: {
        title: 'After Wisdom Teeth Removal',
        immediate: [
          'Bite on gauze for 45 minutes',
          'Apply ice for 20 minutes on, 20 off (first 24 hours)',
          'Rest with head elevated',
          'Do NOT smoke for at least 72 hours',
          'Do NOT use straw for 1 week',
          'Do NOT spit - let saliva drain',
          'Eat ice cream or popsicles (helps swelling)'
        ],
        ongoing: [
          'Stick to soft diet for 3-5 days',
          'Rinse gently with salt water after 24 hours',
          'Take prescribed pain medication before numbness wears off',
          'Swelling peaks at 48-72 hours',
          'Start jaw exercises after 48 hours',
          'Avoid exercise for 3-4 days',
          'Sleep with head elevated for 3 nights'
        ],
        warning: 'Call dentist immediately if: Severe pain after day 3-4 (dry socket), fever over 101°F, difficulty breathing/swallowing, excessive bleeding after 24 hours, numbness persisting beyond 8 hours, pus or foul taste'
      },
      nextVisit: { days: 7, reason: 'Check healing and remove stitches if needed' }
    },
    'Dental Veneers': {
      category: 'Cosmetic',
      duration: '2-3 visits',
      icon: '😁',
      before: {
        title: 'Before Your Veneers',
        tips: [
          'Understand veneers are permanent (enamel removed)',
          'Discuss mock-up or temporary veneers first',
          'Address any oral health issues first',
          'Take "before" photos',
          'Discuss desired shade with dentist'
        ],
        expectations: 'Thin layer of enamel removed from front of teeth. Temporary veneers worn 1-2 weeks while permanent ones are made.'
      },
      after: {
        title: 'After Your Veneers',
        immediate: [
          'With temporaries: Be very careful - they\'re fragile',
          'Avoid hard, sticky, or staining foods',
          'Use soft-bristled toothbrush',
          'Sensitivity is normal with temporaries'
        ],
        ongoing: [
          'After permanent veneers: Treat like natural teeth',
          'Brush and floss normally',
          'Avoid biting hard objects (ice, pens, nails)',
          'Use mouthguard if you grind teeth',
          'Avoid excessive coffee/tea/red wine for longevity',
          'Veneers can last 10-15 years with proper care'
        ],
        warning: 'Call dentist if: Veneer chips or cracks, persistent sensitivity after 2 weeks, veneer feels rough or sharp, gums around veneer are irritated'
      },
      nextVisit: { weeks: 2, reason: 'Place permanent veneers and final adjustments' }
    },
    'Orthodontics (Braces)': {
      category: 'Orthodontic',
      duration: '18-36 months average',
      icon: '🦷',
      before: {
        title: 'Before Getting Braces',
        tips: [
          'Get professional cleaning before placement',
          'Address any cavities or gum disease',
          'Stock up on orthodontic supplies (wax, special toothbrush)',
          'Learn proper cleaning techniques',
          'Discuss food restrictions'
        ],
        expectations: 'Initial placement takes 1-2 hours. Adjustments every 4-8 weeks. Some discomfort for few days after each adjustment.'
      },
      after: {
        title: 'Living with Braces',
        immediate: [
          'First week: Soreness is normal',
          'Eat only soft foods for first few days',
          'Use orthodontic wax on any irritating brackets',
          'Take pain reliever as needed',
          'Rinse with warm salt water for mouth sores'
        ],
        ongoing: [
          'Brush after every meal (carry travel brush)',
          'Use floss threader or water flosser daily',
          'Avoid hard foods (nuts, hard candy, ice)',
          'Avoid sticky foods (caramel, gum, taffy)',
          'Avoid crunchy foods (popcorn, chips)',
          'Wear rubber bands as prescribed',
          'Attend all adjustment appointments',
          'Use mouthguard for sports'
        ],
        warning: 'Call orthodontist if: Wire poking and can\'t cover with wax, bracket breaks off, severe pain lasting more than week, signs of infection around brackets'
      },
      nextVisit: { weeks: 6, reason: 'Regular adjustment appointment' }
    },
    'Dentures': {
      category: 'Restorative',
      duration: 'Multiple visits over 4-8 weeks',
      icon: '🦷',
      before: {
        title: 'Before Getting Dentures',
        tips: [
          'If extractions needed, allow healing time',
          'Prepare for adjustment period',
          'Learn about immediate vs conventional dentures',
          'Discuss expectations with dentist',
          'Understand speech and eating will feel different initially'
        ],
        expectations: 'Multiple appointments for impressions, fittings, adjustments. Adjustment period of 4-8 weeks is normal.'
      },
      after: {
        title: 'Living with Dentures',
        immediate: [
          'First 24 hours: Leave dentures in (helps form fit)',
          'Expect some discomfort and excess saliva',
          'Eat soft foods cut into small pieces',
          'Speak slowly and practice reading aloud',
          'Dentures may feel loose initially as mouth adjusts'
        ],
        ongoing: [
          'Remove and clean after every meal',
          'Brush dentures with denture brush and paste',
          'Soak overnight in denture solution',
          'Rinse mouth and massage gums daily',
          'Never use hot water (can warp dentures)',
          'Handle carefully - they can break',
          'Return for adjustments as needed',
          'Use denture adhesive if recommended'
        ],
        warning: 'Call dentist if: Sores that don\'t heal, difficulty eating after 2 weeks, dentures crack or break, persistent bad fit, signs of infection, difficulty speaking after 4 weeks'
      },
      nextVisit: { weeks: 2, reason: 'First adjustment and check fit' }
    }
  };

  const calculateNextAppointment = (procedure, completionDate) => {
    const date = new Date(completionDate);
    const nextVisit = procedure.nextVisit;
    
    if (nextVisit.days) {
      date.setDate(date.getDate() + nextVisit.days);
    } else if (nextVisit.weeks) {
      date.setDate(date.getDate() + (nextVisit.weeks * 7));
    } else if (nextVisit.months) {
      date.setMonth(date.getMonth() + nextVisit.months);
    }
    
    return date.toISOString().split('T')[0];
  };

  const tabs = [
    { id: 'home', icon: Smile, label: 'Home' },
    { id: 'profile', icon: User, label: 'Profile' },
    { id: 'procedures', icon: Activity, label: 'Procedures' },
    { id: 'pregnancy', icon: Baby, label: 'Family' },
    { id: 'lifestyle', icon: Coffee, label: 'Lifestyle' },
    { id: 'learn', icon: BookOpen, label: 'Learn' },
  ];

  const OnboardingView = () => {
    const [step, setStep] = useState(1);
    const [profile, setProfile] = useState({
      age: '',
      sex: '',
      userType: '',
      isPregnant: false,
      pregnancyWeeks: '',
      hasChildren: false,
      children: [],
      isDiabetic: false,
      isSmoker: false,
      hasConditions: false,
      conditions: []
    });

    const completeOnboarding = () => {
      saveUserProfile(profile);
      setShowOnboarding(false);
    };

    if (step === 1) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full">
            <Smile className="w-16 h-16 text-blue-500 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-center mb-2">Welcome to SmileCare!</h1>
            <p className="text-gray-600 text-center mb-6">Your personalized dental health companion for life</p>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Your Age</label>
                <input type="number" value={profile.age} onChange={(e) => setProfile({...profile, age: e.target.value})} placeholder="Enter your age" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Sex</label>
                <div className="grid grid-cols-2 gap-3">
                  <button onClick={() => setProfile({...profile, sex: 'male'})} className={`py-3 rounded-lg border-2 font-medium ${profile.sex === 'male' ? 'bg-blue-500 text-white border-blue-500' : 'bg-white text-gray-700 border-gray-300'}`}>Male</button>
                  <button onClick={() => setProfile({...profile, sex: 'female'})} className={`py-3 rounded-lg border-2 font-medium ${profile.sex === 'female' ? 'bg-pink-500 text-white border-pink-500' : 'bg-white text-gray-700 border-gray-300'}`}>Female</button>
                </div>
              </div>

              <button onClick={() => setStep(2)} disabled={!profile.age || !profile.sex} className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed">Continue</button>
            </div>
          </div>
        </div>
      );
    }

    if (step === 2) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full">
            <h2 className="text-2xl font-bold mb-4">Tell us about yourself</h2>
            
            <div className="space-y-3 mb-6">
              <button onClick={() => setProfile({...profile, userType: 'adult'})} className={`w-full p-4 rounded-lg border-2 text-left ${profile.userType === 'adult' ? 'bg-blue-50 border-blue-500' : 'border-gray-300'}`}>
                <h3 className="font-semibold">Adult (Without Children)</h3>
                <p className="text-sm text-gray-600">General dental care</p>
              </button>
              
              {profile.sex === 'female' && (
                <button onClick={() => setProfile({...profile, userType: 'pregnant', isPregnant: true})} className={`w-full p-4 rounded-lg border-2 text-left ${profile.userType === 'pregnant' ? 'bg-pink-50 border-pink-500' : 'border-gray-300'}`}>
                  <h3 className="font-semibold">Pregnant Mother</h3>
                  <p className="text-sm text-gray-600">Pregnancy dental care</p>
                </button>
              )}
              
              <button onClick={() => setProfile({...profile, userType: 'parent', hasChildren: true})} className={`w-full p-4 rounded-lg border-2 text-left ${profile.userType === 'parent' ? 'bg-green-50 border-green-500' : 'border-gray-300'}`}>
                <h3 className="font-semibold">Parent</h3>
                <p className="text-sm text-gray-600">Track family oral health</p>
              </button>
              
              {parseInt(profile.age) >= 10 && parseInt(profile.age) <= 19 && (
                <button onClick={() => setProfile({...profile, userType: 'teen'})} className={`w-full p-4 rounded-lg border-2 text-left ${profile.userType === 'teen' ? 'bg-purple-50 border-purple-500' : 'border-gray-300'}`}>
                  <h3 className="font-semibold">Teenager</h3>
                  <p className="text-sm text-gray-600">Teen dental care</p>
                </button>
              )}
            </div>

            <button onClick={() => setStep(3)} disabled={!profile.userType} className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-lg font-medium disabled:opacity-50">Continue</button>
          </div>
        </div>
      );
    }

    if (step === 3) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-4">Health Information</h2>
            
            <div className="space-y-4">
              {profile.isPregnant && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Pregnancy Week</label>
                  <input type="number" max="42" value={profile.pregnancyWeeks} onChange={(e) => setProfile({...profile, pregnancyWeeks: e.target.value})} placeholder="Enter week number" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-pink-500 focus:outline-none" />
                </div>
              )}

              <div className="border-2 border-gray-200 rounded-lg p-4">
                <label className="flex items-center space-x-3">
                  <input type="checkbox" checked={profile.isDiabetic} onChange={(e) => setProfile({...profile, isDiabetic: e.target.checked})} className="w-5 h-5" />
                  <div>
                    <span className="font-medium">I have diabetes</span>
                    <p className="text-xs text-gray-600">Special care tips for diabetics</p>
                  </div>
                </label>
              </div>

              <div className="border-2 border-gray-200 rounded-lg p-4">
                <label className="flex items-center space-x-3">
                  <input type="checkbox" checked={profile.isSmoker} onChange={(e) => setProfile({...profile, isSmoker: e.target.checked})} className="w-5 h-5" />
                  <div>
                    <span className="font-medium">I smoke</span>
                    <p className="text-xs text-gray-600">Get quit tips and oral care advice</p>
                  </div>
                </label>
              </div>

              <div className="border-2 border-gray-200 rounded-lg p-4">
                <label className="flex items-center space-x-3">
                  <input type="checkbox" checked={profile.hasConditions} onChange={(e) => setProfile({...profile, hasConditions: e.target.checked})} className="w-5 h-5" />
                  <div>
                    <span className="font-medium">I have pre-existing dental conditions</span>
                    <p className="text-xs text-gray-600">Track treatments and appointments</p>
                  </div>
                </label>
              </div>
            </div>

            <button onClick={completeOnboarding} className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-lg font-medium mt-6">Complete Setup</button>
          </div>
        </div>
      );
    }
  };

  const HomeView = () => {
    const todayStatus = getTodayStatus();
    
    return (
      <div className="space-y-6">
        {showShareMessage && (
          <div className="fixed top-4 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50">
            Progress ready to share! 🎉
          </div>
        )}
        
        <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl p-6 text-white shadow-lg">
          <h2 className="text-2xl font-bold mb-2">Welcome Back!</h2>
          <p className="text-blue-100 mb-4">Your smile journey continues</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Award className="w-12 h-12" />
              <div>
                <p className="text-sm text-blue-100">Current Streak</p>
                <p className="text-3xl font-bold">{brushingStreak} days {brushingStreak > 0 && '🔥'}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-blue-100">Total Brushes</p>
              <p className="text-2xl font-bold">{totalBrushes}</p>
              <button onClick={shareProgress} className="mt-2 text-xs bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full flex items-center space-x-1">
                <Share2 className="w-3 h-3" />
                <span>Share</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button onClick={() => !todayStatus.morning && markBrushingComplete('morning')} disabled={todayStatus.morning} className={`rounded-xl p-4 border-2 transition-all ${todayStatus.morning ? 'bg-green-50 border-green-300' : 'bg-white border-orange-200 hover:border-orange-400'}`}>
            <CheckCircle className={`w-8 h-8 mb-2 ${todayStatus.morning ? 'text-green-500' : 'text-orange-500'}`} />
            <h3 className="font-semibold text-gray-800">Morning Brush</h3>
            <p className="text-sm text-gray-600">{todayStatus.morning ? 'Completed ✓' : 'Tap when done'}</p>
          </button>
          
          <button onClick={() => !todayStatus.evening && markBrushingComplete('evening')} disabled={todayStatus.evening} className={`rounded-xl p-4 border-2 transition-all ${todayStatus.evening ? 'bg-green-50 border-green-300' : 'bg-white border-purple-200 hover:border-purple-400'}`}>
            <CheckCircle className={`w-8 h-8 mb-2 ${todayStatus.evening ? 'text-green-500' : 'text-purple-500'}`} />
            <h3 className="font-semibold text-gray-800">Evening Brush</h3>
            <p className="text-sm text-gray-600">{todayStatus.evening ? 'Completed ✓' : 'Tap when done'}</p>
          </button>
        </div>

        {userProfile && userProfile.isPregnant && (
          <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-4 border-2 border-pink-200">
            <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
              <Baby className="w-5 h-5 text-pink-500 mr-2" />
              Pregnancy Week {userProfile.pregnancyWeeks || '?'}
            </h3>
            <p className="text-sm text-gray-700">Remember: Brush gently, avoid acidic foods, and maintain regular dental visits during pregnancy.</p>
          </div>
        )}

        {userProfile && userProfile.isDiabetic && (
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border-2 border-blue-200">
            <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
              <Droplet className="w-5 h-5 text-blue-500 mr-2" />
              Diabetes Care Reminder
            </h3>
            <p className="text-sm text-gray-700">Check your blood sugar regularly and brush after meals to prevent gum disease.</p>
          </div>
        )}

        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-200">
          <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
            <Heart className="w-5 h-5 text-purple-500 mr-2" />
            Daily Tip
          </h3>
          <p className="text-gray-700">Brush for 2 minutes twice daily using gentle circular motions. Don't forget your tongue!</p>
        </div>

        <div className="bg-white rounded-xl p-4 border-2 border-gray-200">
          <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
            <TrendingUp className="w-5 h-5 text-blue-500 mr-2" />
            Week Progress
          </h3>
          <div className="flex justify-between items-end">
            {getWeekProgress().map((day, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className={`w-8 rounded-t-lg transition-all ${day.completed ? 'bg-green-500 h-16' : 'bg-gray-200 h-6'}`} />
                <p className="text-xs text-gray-600 mt-2">{day.day}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const ProceduresView = () => {
    const [showAddProcedure, setShowAddProcedure] = useState(false);
    const [selectedProc, setSelectedProc] = useState('');
    const [procedureDate, setProcedureDate] = useState('');

    const addProcedure = () => {
      if (!selectedProc || !procedureDate) return;
      
      const procedure = dentalProceduresData[selectedProc];
      const nextAppt = calculateNextAppointment(procedure, procedureDate);
      
      const newProcedure = {
        name: selectedProc,
        date: procedureDate,
        category: procedure.category,
        nextAppointment: nextAppt,
        nextReason: procedure.nextVisit.reason,
        completed: false
      };
      
      setProcedures([...procedures, newProcedure]);
      setShowAddProcedure(false);
      setSelectedProc('');
      setProcedureDate('');
      
      // Save to storage
      const updatedData = {...userData, procedures: [...procedures, newProcedure]};
      saveUserData();
    };

    if (selectedProcedure) {
      const procedure = dentalProceduresData[selectedProcedure];
      
      return (
        <div className="space-y-4">
          <button onClick={() => setSelectedProcedure(null)} className="flex items-center text-blue-600 hover:text-blue-700 font-medium">
            <ChevronRight className="w-5 h-5 rotate-180 mr-1" />
            Back to Procedures
          </button>

          <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center space-x-3 mb-2">
              <span className="text-4xl">{procedure.icon}</span>
              <div>
                <h2 className="text-2xl font-bold">{selectedProcedure}</h2>
                <p className="text-blue-100">{procedure.category} • {procedure.duration}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 border-2 border-blue-200">
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
              <Info className="w-5 h-5 text-blue-500 mr-2" />
              {procedure.before.title}
            </h3>
            <p className="text-sm text-gray-700 mb-3 bg-blue-50 p-3 rounded-lg">
              <strong>What to Expect:</strong> {procedure.before.expectations}
            </p>
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-800">Preparation Tips:</p>
              <ul className="space-y-1">
                {procedure.before.tips.map((tip, idx) => (
                  <li key={idx} className="text-sm text-gray-700 flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 border-2 border-green-200">
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
              <Heart className="w-5 h-5 text-green-500 mr-2" />
              {procedure.after.title}
            </h3>
            
            <div className="mb-4">
              <p className="text-sm font-medium text-gray-800 mb-2">Immediate Care (First 24-48 hours):</p>
              <ul className="space-y-1">
                {procedure.after.immediate.map((tip, idx) => (
                  <li key={idx} className="text-sm text-gray-700 flex items-start">
                    <span className="text-green-500 mr-2">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-4">
              <p className="text-sm font-medium text-gray-800 mb-2">Ongoing Care:</p>
              <ul className="space-y-1">
                {procedure.after.ongoing.map((tip, idx) => (
                  <li key={idx} className="text-sm text-gray-700 flex items-start">
                    <span className="text-blue-500 mr-2">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-red-50 p-3 rounded-lg border-2 border-red-200">
              <p className="text-sm font-medium text-red-700 mb-1 flex items-center">
                <AlertCircle className="w-4 h-4 mr-2" />
                When to Call Your Dentist:
              </p>
              <p className="text-sm text-gray-700">{procedure.after.warning}</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-5 border-2 border-purple-200">
            <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
              <Calendar className="w-5 h-5 text-purple-500 mr-2" />
              Next Appointment
            </h3>
            <p className="text-sm text-gray-700">
              Schedule follow-up in <strong>{procedure.nextVisit.days ? `${procedure.nextVisit.days} days` : procedure.nextVisit.weeks ? `${procedure.nextVisit.weeks} weeks` : `${procedure.nextVisit.months} months`}</strong>
            </p>
            <p className="text-xs text-gray-600 mt-1">Reason: {procedure.nextVisit.reason}</p>
          </div>
        </div>
      );
    }

    if (showAddProcedure) {
      return (
        <div className="space-y-4">
          <button onClick={() => setShowAddProcedure(false)} className="flex items-center text-blue-600 hover:text-blue-700 font-medium">
            <ChevronRight className="w-5 h-5 rotate-180 mr-1" />
            Cancel
          </button>

          <div className="bg-white rounded-xl p-5 border-2 border-gray-200">
            <h3 className="font-semibold text-gray-800 mb-4">Add Dental Procedure</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Procedure</label>
                <select value={selectedProc} onChange={(e) => setSelectedProc(e.target.value)} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none">
                  <option value="">Choose a procedure...</option>
                  {Object.keys(dentalProceduresData).map((proc) => (
                    <option key={proc} value={proc}>{proc}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Procedure Date</label>
                <input type="date" value={procedureDate} onChange={(e) => setProcedureDate(e.target.value)} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none" />
              </div>

              <button onClick={addProcedure} disabled={!selectedProc || !procedureDate} className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed">
                Add Procedure
              </button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <div className="bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl p-6 text-white shadow-lg">
          <h2 className="text-2xl font-bold mb-2 flex items-center">
            <Activity className="w-8 h-8 mr-2" />
            My Procedures
          </h2>
          <p className="text-blue-100">Track treatments and get personalized care tips</p>
        </div>

        <button onClick={() => setShowAddProcedure(true)} className="w-full bg-white border-2 border-dashed border-blue-300 rounded-xl p-4 hover:border-blue-500 hover:bg-blue-50 transition-all">
          <Plus className="w-6 h-6 text-blue-500 mx-auto mb-2" />
          <p className="text-sm font-medium text-blue-600">Add New Procedure</p>
        </button>

        {procedures.length === 0 ? (
          <div className="bg-white rounded-xl p-8 border-2 border-gray-200 text-center">
            <Activity className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-600 mb-2">No procedures tracked yet</p>
            <p className="text-sm text-gray-500">Add a procedure to get personalized care instructions and appointment reminders</p>
          </div>
        ) : (
          <div className="space-y-3">
            {procedures.map((proc, idx) => (
              <div key={idx} className="bg-white rounded-xl p-4 border-2 border-gray-200 hover:border-blue-300 transition-all">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{dentalProceduresData[proc.name]?.icon}</span>
                    <div>
                      <h3 className="font-semibold text-gray-800">{proc.name}</h3>
                      <p className="text-xs text-gray-500">Completed: {new Date(proc.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">{proc.category}</span>
                </div>
                
                {proc.nextAppointment && new Date(proc.nextAppointment) > new Date() && (
                  <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-200 mb-2">
                    <p className="text-xs font-medium text-yellow-800 flex items-center">
                      <Bell className="w-3 h-3 mr-1" />
                      Next Visit: {new Date(proc.nextAppointment).toLocaleDateString()}
                    </p>
                    <p className="text-xs text-yellow-700 mt-1">{proc.nextReason}</p>
                  </div>
                )}

                <button onClick={() => setSelectedProcedure(proc.name)} className="text-xs text-blue-600 font-medium flex items-center mt-2">
                  View Care Instructions
                  <ChevronRight className="w-3 h-3 ml-1" />
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-5 border-2 border-green-200">
          <h3 className="font-semibold text-gray-800 mb-3">Common Procedures</h3>
          <div className="grid grid-cols-2 gap-2">
            {Object.keys(dentalProceduresData).slice(0, 6).map((proc) => (
              <button key={proc} onClick={() => setSelectedProcedure(proc)} className="text-left p-3 bg-white rounded-lg border border-gray-200 hover:border-green-400 transition-all">
                <span className="text-xl mb-1 block">{dentalProceduresData[proc].icon}</span>
                <p className="text-xs font-medium text-gray-800">{proc}</p>
                <p className="text-xs text-gray-500">{dentalProceduresData[proc].category}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const ProfileView = () => {
    return (
      <div className="space-y-4">
        <div className="bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl p-6 text-white shadow-lg">
          <h2 className="text-2xl font-bold mb-2 flex items-center">
            <User className="w-8 h-8 mr-2" />
            Your Profile
          </h2>
          <p className="text-indigo-100">Manage your health information</p>
        </div>

        {userProfile && (
          <div className="bg-white rounded-xl p-5 border-2 border-gray-200">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Age</span>
                <span className="font-semibold text-gray-800">{userProfile.age} years</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Sex</span>
                <span className="font-semibold text-gray-800 capitalize">{userProfile.sex}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Profile Type</span>
                <span className="font-semibold text-gray-800 capitalize">{userProfile.userType}</span>
              </div>
              {userProfile.isPregnant && (
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Pregnancy Week</span>
                  <span className="font-semibold text-pink-600">{userProfile.pregnancyWeeks}</span>
                </div>
              )}
            </div>
            <button onClick={() => setShowOnboarding(true)} className="w-full mt-4 bg-indigo-500 text-white py-2 rounded-lg font-medium flex items-center justify-center space-x-2">
              <Edit className="w-4 h-4" />
              <span>Edit Profile</span>
            </button>
          </div>
        )}

        <div className="bg-white rounded-xl p-5 border-2 border-gray-200">
          <h3 className="font-semibold text-gray-800 mb-3">Health Conditions</h3>
          <div className="space-y-2">
            {userProfile && userProfile.isDiabetic && (
              <div className="flex items-center space-x-2 text-sm">
                <Droplet className="w-4 h-4 text-blue-500" />
                <span>Diabetes</span>
              </div>
            )}
            {userProfile && userProfile.isSmoker && (
              <div className="flex items-center space-x-2 text-sm">
                <Cigarette className="w-4 h-4 text-red-500" />
                <span>Smoker</span>
              </div>
            )}
            {(!userProfile || (!userProfile.isDiabetic && !userProfile.isSmoker && !userProfile.hasConditions)) && (
              <p className="text-sm text-gray-500">No conditions reported</p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 border-2 border-gray-200">
          <h3 className="font-semibold text-gray-800 mb-3 flex items-center justify-between">
            <span>Upcoming Appointments</span>
            <button className="text-blue-500 text-sm flex items-center">
              <Plus className="w-4 h-4 mr-1" />
              Add
            </button>
          </h3>
          {appointments.length === 0 ? (
            <p className="text-sm text-gray-500">No appointments scheduled</p>
          ) : (
            <div className="space-y-2">
              {appointments.map((apt, idx) => (
                <div key={idx} className="flex items-center justify-between text-sm bg-blue-50 p-3 rounded-lg">
                  <div>
                    <p className="font-medium">{apt.type}</p>
                    <p className="text-gray-600">{apt.date}</p>
                  </div>
                  <Clock className="w-4 h-4 text-blue-500" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  const PregnancyFamilyView = () => {
    return (
      <div className="space-y-4">
        <div className="bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl p-6 text-white shadow-lg">
          <h2 className="text-2xl font-bold mb-2 flex items-center">
            <Baby className="w-8 h-8 mr-2" />
            Family Dental Care
          </h2>
          <p className="text-pink-100">Track your family's oral health journey</p>
        </div>

        {userProfile && userProfile.isPregnant && (
          <div className="bg-white rounded-xl p-5 border-2 border-pink-200">
            <h3 className="font-semibold text-gray-800 mb-3 text-lg">Pregnancy Dental Care</h3>
            <div className="space-y-3 text-sm text-gray-700">
              <div className="bg-pink-50 p-3 rounded-lg">
                <p className="font-medium mb-1">Week {userProfile.pregnancyWeeks}: What to Expect</p>
                <p>Your baby's teeth are developing! Maintain good oral hygiene and eat calcium-rich foods.</p>
              </div>
              
              <div>
                <p className="font-semibold mb-2">✓ Do's During Pregnancy:</p>
                <ul className="space-y-1 ml-4">
                  <li>• Brush twice daily with fluoride toothpaste</li>
                  <li>• Visit dentist for checkups (2nd trimester is safest)</li>
                  <li>• Eat calcium-rich foods (milk, cheese, yogurt)</li>
                  <li>• Rinse after morning sickness</li>
                  <li>• Use soft-bristled toothbrush</li>
                </ul>
              </div>

              <div>
                <p className="font-semibold mb-2">✗ Avoid During Pregnancy:</p>
                <ul className="space-y-1 ml-4">
                  <li>• Elective dental procedures</li>
                  <li>• Excessive sugar intake</li>
                  <li>• Acidic foods right after vomiting</li>
                  <li>• Teeth whitening treatments</li>
                </ul>
              </div>

              <div className="bg-yellow-50 p-3 rounded-lg">
                <p className="font-medium">⚠️ Common Pregnancy Dental Issues:</p>
                <p className="mt-1">Gingivitis, sensitive gums, increased cavities. Report any issues to your dentist immediately.</p>
              </div>
            </div>
          </div>
        )}

        <div className="bg-white rounded-xl p-5 border-2 border-gray-200">
          <h3 className="font-semibold text-gray-800 mb-3 flex items-center justify-between">
            <span>Your Children</span>
            <button className="text-blue-500 text-sm flex items-center">
              <Plus className="w-4 h-4 mr-1" />
              Add Child
            </button>
          </h3>
          
          {children.length === 0 ? (
            <div className="text-center py-6">
              <Baby className="w-12 h-12 text-gray-300 mx-auto mb-2" />
              <p className="text-sm text-gray-500">No children added yet</p>
              <p className="text-xs text-gray-400 mt-1">Track your children's dental development</p>
            </div>
          ) : (
            <div className="space-y-3">
              {children.map((child, idx) => (
                <div key={idx} className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-gray-800">{child.name}</h4>
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">{calculateAge(child.birthDate)} years</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">Next milestone: First adult tooth expected</p>
                  <button className="text-xs text-blue-600 font-medium">View Development Timeline →</button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-5 border-2 border-green-200">
          <h3 className="font-semibold text-gray-800 mb-3">Dental Development Guide</h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-start space-x-3">
              <div className="bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">0-6</div>
              <div>
                <p className="font-medium">Months: First Tooth</p>
                <p className="text-gray-600">Baby's first tooth appears. Clean with soft cloth. No toothpaste needed yet.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">1-3</div>
              <div>
                <p className="font-medium">Years: All Baby Teeth</p>
                <p className="text-gray-600">Start brushing twice daily. First dental visit recommended.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">6-7</div>
              <div>
                <p className="font-medium">Years: First Adult Tooth</p>
                <p className="text-gray-600">Molars appear. Increase brushing supervision. Consider sealants.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">12+</div>
              <div>
                <p className="font-medium">Years: All Adult Teeth</p>
                <p className="text-gray-600">Teach proper flossing. Watch for wisdom teeth development.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const LifestyleView = () => {
    return (
      <div className="space-y-4">
        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-6 text-white shadow-lg">
          <h2 className="text-2xl font-bold mb-2 flex items-center">
            <Coffee className="w-8 h-8 mr-2" />
            Lifestyle & Habits
          </h2>
          <p className="text-orange-100">How your choices affect your smile</p>
        </div>

        <div className="bg-white rounded-xl p-5 border-2 border-gray-200">
          <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
            <Coffee className="w-5 h-5 text-orange-500 mr-2" />
            Diet & Nutrition
          </h3>
          <div className="space-y-3 text-sm">
            <div className="bg-green-50 p-3 rounded-lg">
              <p className="font-medium text-green-700 mb-2">✓ Best Foods for Teeth:</p>
              <p className="text-gray-700">Dairy (calcium), crunchy vegetables, leafy greens, nuts, water</p>
            </div>
            <div className="bg-red-50 p-3 rounded-lg">
              <p className="font-medium text-red-700 mb-2">✗ Foods to Limit:</p>
              <p className="text-gray-700">Sugary drinks, candy, acidic foods, sticky snacks, alcohol</p>
            </div>
          </div>
        </div>

        {userProfile && userProfile.isSmoker && (
          <div className="bg-white rounded-xl p-5 border-2 border-red-300">
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
              <Cigarette className="w-5 h-5 text-red-500 mr-2" />
              Smoking & Oral Health
            </h3>
            <div className="space-y-3 text-sm text-gray-700">
              <div className="bg-red-50 p-3 rounded-lg">
                <p className="font-medium text-red-700 mb-1">Health Risks:</p>
                <ul className="space-y-1 ml-4">
                  <li>• 2x higher risk of gum disease</li>
                  <li>• Slower healing after dental procedures</li>
                  <li>• Increased risk of oral cancer</li>
                  <li>• Tooth discoloration and bad breath</li>
                  <li>• Higher cavity risk</li>
                </ul>
              </div>
              <div className="bg-green-50 p-3 rounded-lg">
                <p className="font-medium text-green-700 mb-1">Quit Tips:</p>
                <ul className="space-y-1 ml-4">
                  <li>• Set a quit date</li>
                  <li>• Use nicotine replacement therapy</li>
                  <li>• Avoid triggers</li>
                  <li>• Seek support groups</li>
                  <li>• Reward yourself for milestones</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {userProfile && userProfile.isDiabetic && (
          <div className="bg-white rounded-xl p-5 border-2 border-blue-300">
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
              <Droplet className="w-5 h-5 text-blue-500 mr-2" />
              Diabetes & Dental Care
            </h3>
            <div className="space-y-3 text-sm text-gray-700">
              <div className="bg-blue-50 p-3 rounded-lg">
                <p className="font-medium text-blue-700 mb-1">Why It Matters:</p>
                <p>Diabetes reduces your ability to fight infections, making gum disease more likely and severe.</p>
              </div>
              <div className="bg-yellow-50 p-3 rounded-lg">
                <p className="font-medium text-yellow-700 mb-1">Special Care Tips:</p>
                <ul className="space-y-1 ml-4">
                  <li>• Control blood sugar levels</li>
                  <li>• Brush after every meal</li>
                  <li>• Visit dentist every 3-4 months</li>
                  <li>• Tell dentist about blood sugar changes</li>
                  <li>• Watch for gum bleeding or swelling</li>
                  <li>• Stay hydrated to prevent dry mouth</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        <div className="bg-white rounded-xl p-5 border-2 border-gray-200">
          <h3 className="font-semibold text-gray-800 mb-3">Daily Habits Checklist</h3>
          <div className="space-y-2">
            <label className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <input type="checkbox" className="w-5 h-5" />
              <span className="text-sm">Drink 8 glasses of water daily</span>
            </label>
            <label className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <input type="checkbox" className="w-5 h-5" />
              <span className="text-sm">Limit sugary snacks between meals</span>
            </label>
            <label className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <input type="checkbox" className="w-5 h-5" />
              <span className="text-sm">Eat calcium-rich foods</span>
            </label>
            <label className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <input type="checkbox" className="w-5 h-5" />
              <span className="text-sm">Avoid acidic drinks</span>
            </label>
          </div>
        </div>
      </div>
    );
  };

  const LearnView = () => {
    return (
      <div className="space-y-4">
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 text-white shadow-lg">
          <h2 className="text-2xl font-bold mb-2">Dental Education</h2>
          <p className="text-purple-100">Learn about comprehensive dental care</p>
        </div>

        <div className="bg-white rounded-xl p-5 border-2 border-gray-200">
          <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
            <Shield className="w-5 h-5 text-blue-500 mr-2" />
            Preventive Dentistry
          </h3>
          <p className="text-sm text-gray-700 mb-3">Preventing dental problems before they start</p>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>• Regular checkups every 6 months</li>
            <li>• Daily brushing and flossing</li>
            <li>• Fluoride treatments</li>
            <li>• Dental sealants for children</li>
            <li>• Healthy diet choices</li>
          </ul>
        </div>

        <div className="bg-white rounded-xl p-5 border-2 border-gray-200">
          <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
            <Sparkles className="w-5 h-5 text-pink-500 mr-2" />
            Cosmetic Dentistry
          </h3>
          <p className="text-sm text-gray-700 mb-3">Enhancing the appearance of your smile</p>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>• Teeth whitening</li>
            <li>• Veneers</li>
            <li>• Bonding</li>
            <li>• Orthodontics (braces, aligners)</li>
            <li>• Gum contouring</li>
          </ul>
        </div>

        <div className="bg-white rounded-xl p-5 border-2 border-gray-200">
          <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
            <Wrench className="w-5 h-5 text-orange-500 mr-2" />
            Restorative Dentistry
          </h3>
          <p className="text-sm text-gray-700 mb-3">Repairing and replacing damaged teeth</p>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>• Fillings for cavities</li>
            <li>• Crowns and bridges</li>
            <li>• Dental implants</li>
            <li>• Root canals</li>
            <li>• Dentures</li>
          </ul>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-5 border-2 border-blue-200">
          <h3 className="font-semibold text-gray-800 mb-3">Age-Specific Dental Care</h3>
          <div className="space-y-3 text-sm">
            <details className="bg-white p-3 rounded-lg">
              <summary className="font-medium cursor-pointer">Infants (0-2 years)</summary>
              <p className="text-gray-600 mt-2">Clean gums with soft cloth. First tooth care. Avoid bottle at bedtime.</p>
            </details>
            <details className="bg-white p-3 rounded-lg">
              <summary className="font-medium cursor-pointer">Children (3-12 years)</summary>
              <p className="text-gray-600 mt-2">Establish brushing routine. First dental visit. Fluoride treatments. Sealants.</p>
            </details>
            <details className="bg-white p-3 rounded-lg">
              <summary className="font-medium cursor-pointer">Teens (13-19 years)</summary>
              <p className="text-gray-600 mt-2">Wisdom teeth monitoring. Orthodontics. Sports mouthguards. Cavity prevention.</p>
            </details>
            <details className="bg-white p-3 rounded-lg">
              <summary className="font-medium cursor-pointer">Adults (20-64 years)</summary>
              <p className="text-gray-600 mt-2">Gum disease prevention. Regular cleanings. Cosmetic options. Lifestyle management.</p>
            </details>
            <details className="bg-white p-3 rounded-lg">
              <summary className="font-medium cursor-pointer">Seniors (65+ years)</summary>
              <p className="text-gray-600 mt-2">Dry mouth management. Denture care. Medication effects. Root decay prevention.</p>
            </details>
          </div>
        </div>
      </div>
    );
  };

  const EmergencyView = () => {
    const emergencyGuides = [
      { issue: 'Toothache', severity: 'medium', help: 'Rinse with warm salt water. Take pain relief. See dentist within 24 hours.' },
      { issue: 'Knocked Out Tooth', severity: 'high', help: 'Handle by crown only. Keep in milk. See dentist within 30 minutes!' },
      { issue: 'Bleeding Gums', severity: 'low', help: 'Rinse with salt water. Apply gentle pressure. See dentist if persistent.' },
      { issue: 'Broken Tooth', severity: 'medium', help: 'Save pieces. Apply cold compress. See dentist same day.' },
      { issue: 'Abscess', severity: 'high', help: 'URGENT! Call dentist immediately. Never drain yourself.' },
    ];

    const nearbyDentists = [
      { name: 'Dental Art Center Malindi', distance: '0.5 km', rating: 4.8, phone: '0703942896', address: 'Oasis Mall, Malindi-Lamu Road' },
      { name: 'Malindi District Hospital', distance: '2.1 km', rating: 4.2, phone: '0000000000', address: 'Lamu Road, Malindi' },
    ];

    return (
      <div className="space-y-4">
        <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl p-6 text-white shadow-lg">
          <h2 className="text-2xl font-bold mb-2">Emergency Help</h2>
          <p className="text-red-100">Quick guides for dental emergencies</p>
        </div>

        <div className="bg-red-50 rounded-xl p-4 border-2 border-red-300">
          <AlertCircle className="w-6 h-6 text-red-600 mb-2" />
          <p className="text-sm text-red-800 font-medium">For severe emergencies, call emergency services immediately.</p>
        </div>

        <div className="space-y-3">
          {emergencyGuides.map((guide, idx) => (
            <div key={idx} className="bg-white rounded-xl p-4 border-2 border-gray-200">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-gray-800">{guide.issue}</h3>
                <span className={`text-xs px-2 py-1 rounded-full ${guide.severity === 'high' ? 'bg-red-100 text-red-700' : guide.severity === 'medium' ? 'bg-orange-100 text-orange-700' : 'bg-yellow-100 text-yellow-700'}`}>
                  {guide.severity.toUpperCase()}
                </span>
              </div>
              <p className="text-sm text-gray-700">{guide.help}</p>
            </div>
          ))}
        </div>

        <div className="bg-blue-50 rounded-xl p-4 border-2 border-blue-200">
          <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
            <MapPin className="w-5 h-5 text-blue-500 mr-2" />
            Nearby Dentists
          </h3>
          <div className="space-y-3">
            {nearbyDentists.map((dentist, idx) => (
              <div key={idx} className="bg-white rounded-lg p-3 border border-gray-200">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-medium text-gray-800 text-sm">{dentist.name}</h4>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">★ {dentist.rating}</span>
                </div>
                <p className="text-xs text-gray-600 mb-2">{dentist.address}</p>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-500">{dentist.distance}</span>
                  <a href={`tel:${dentist.phone}`} className="text-xs text-blue-600 font-medium flex items-center">
                    <Phone className="w-3 h-3 mr-1" />
                    Call Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  if (showOnboarding) {
    return <OnboardingView />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-md mx-auto p-4 pb-24">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-1">SmileCare</h1>
          <p className="text-gray-600 text-sm">Your Lifetime Dental Companion</p>
        </div>

        <div className="mb-6">
          {activeTab === 'home' && <HomeView />}
          {activeTab === 'profile' && <ProfileView />}
          {activeTab === 'procedures' && <ProceduresView />}
          {activeTab === 'pregnancy' && <PregnancyFamilyView />}
          {activeTab === 'lifestyle' && <LifestyleView />}
          {activeTab === 'learn' && <LearnView />}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-gray-200 shadow-lg">
        <div className="max-w-md mx-auto flex justify-around py-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex flex-col items-center space-y-1 px-2 py-2 rounded-lg transition-all ${isActive ? 'text-blue-600' : 'text-gray-500'}`}>
                <Icon className={`w-5 h-5 ${isActive ? 'scale-110' : ''}`} />
                <span className="text-xs font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}