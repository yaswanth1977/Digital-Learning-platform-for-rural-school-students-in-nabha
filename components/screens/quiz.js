import React, { useState, useEffect } from 'react';
import { Clock, CheckCircle, XCircle, Award, RotateCcw, ChevronRight, ChevronLeft, Home, Trophy, Target, BookOpen } from 'lucide-react';

export function Quiz({S_id,user}){
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [score, setScore] = useState(0);
  const [isLoading,setIsLoading] = useState(true)
  const [allAns,setallAns] = useState([])
  // Start empty; content will be set from local bank and/or backend by subject
  const [questions,setQuestion] = useState([])
  const localQuestionBanks = {
    hindi: [
      { id: 1, question: "2 + 5 = ?", options: [
        { id: 'A', text: '6', isCorrect: false },
        { id: 'B', text: '7', isCorrect: true },
        { id: 'C', text: '8', isCorrect: false },
        { id: 'D', text: '9', isCorrect: false }
      ], explanation: "2 में 5 जोड़ने पर 7 प्राप्त होता है (2 + 5 = 7)।" },
      { id: 2, question: "10 में से 4 घटाने पर क्या मिलेगा?", options: [
        { id: 'A', text: '5', isCorrect: false },
        { id: 'B', text: '6', isCorrect: true },
        { id: 'C', text: '7', isCorrect: false },
        { id: 'D', text: '8', isCorrect: false }
      ], explanation: "10 − 4 = 6 होता है।" },
      { id: 3, question: "3 × 6 = ?", options: [
        { id: 'A', text: '12', isCorrect: false },
        { id: 'B', text: '15', isCorrect: false },
        { id: 'C', text: '18', isCorrect: true },
        { id: 'D', text: '20', isCorrect: false }
      ], explanation: "3 × 6 = 18।" },
      { id: 4, question: "यदि एक आयत की लंबाई 8 सेमी और चौड़ाई 4 सेमी है, तो परिमाप क्या होगा?", options: [
        { id: 'A', text: '16 सेमी', isCorrect: false },
        { id: 'B', text: '20 सेमी', isCorrect: false },
        { id: 'C', text: '24 सेमी', isCorrect: true },
        { id: 'D', text: '32 सेमी', isCorrect: false }
      ], explanation: "परिमाप = 2 × (8 + 4) = 24 सेमी।" },
      { id: 5, question: "1 घंटे में कितने मिनट होते हैं?", options: [
        { id: 'A', text: '30', isCorrect: false },
        { id: 'B', text: '45', isCorrect: false },
        { id: 'C', text: '60', isCorrect: true },
        { id: 'D', text: '90', isCorrect: false }
      ], explanation: "1 घंटे में 60 मिनट होते हैं।" },
      { id: 6, question: "एक वर्ग का क्षेत्रफल 49 सेमी² है, तो उसकी भुजा कितनी होगी?", options: [
        { id: 'A', text: '6 सेमी', isCorrect: false },
        { id: 'B', text: '7 सेमी', isCorrect: true },
        { id: 'C', text: '8 सेमी', isCorrect: false },
        { id: 'D', text: '9 सेमी', isCorrect: false }
      ], explanation: "√49 = 7 सेमी।" },
      { id: 7, question: "यदि A = 5 और B = 3 है, तो (A² − B²) का मान क्या होगा?", options: [
        { id: 'A', text: '8', isCorrect: false },
        { id: 'B', text: '15', isCorrect: false },
        { id: 'C', text: '16', isCorrect: true },
        { id: 'D', text: '25', isCorrect: false }
      ], explanation: "(5² − 3²) = 25 − 9 = 16।" },
      { id: 8, question: "(3x + 2) = 11 तो x का मान क्या होगा?", options: [
        { id: 'A', text: '2', isCorrect: false },
        { id: 'B', text: '3', isCorrect: true },
        { id: 'C', text: '4', isCorrect: false },
        { id: 'D', text: '5', isCorrect: false }
      ], explanation: "3x + 2 = 11 ⇒ x = 3।" },
      { id: 9, question: "यदि किसी वृत्त की त्रिज्या 7 सेमी है, तो परिधि क्या होगी? (π = 22/7)", options: [
        { id: 'A', text: '22 सेमी', isCorrect: false },
        { id: 'B', text: '38 सेमी', isCorrect: false },
        { id: 'C', text: '44 सेमी', isCorrect: true },
        { id: 'D', text: '49 सेमी', isCorrect: false }
      ], explanation: "परिधि = 2πr = 44 सेमी।" },
      { id: 10, question: "यदि दो संख्याएँ 12 और 18 हैं, तो उनका LCM क्या होगा?", options: [
        { id: 'A', text: '24', isCorrect: false },
        { id: 'B', text: '30', isCorrect: false },
        { id: 'C', text: '36', isCorrect: true },
        { id: 'D', text: '48', isCorrect: false }
      ], explanation: "12 और 18 का LCM = 36।" },
    ],
    math: [
      { id: 1, question: "Simplify: (3x + 2x) × 2 = ?", options: [
        { id: 'A', text: '5x', isCorrect: false },
        { id: 'B', text: '10x', isCorrect: true },
        { id: 'C', text: '6x', isCorrect: false },
        { id: 'D', text: '8x', isCorrect: false }
      ], explanation: "(3x + 2x) = 5x → 5x × 2 = 10x." },
      { id: 2, question: "If 4 pencils cost ₹20, what is the cost of 9 pencils?", options: [
        { id: 'A', text: '₹40', isCorrect: false },
        { id: 'B', text: '₹45', isCorrect: true },
        { id: 'C', text: '₹35', isCorrect: false },
        { id: 'D', text: '₹50', isCorrect: false }
      ], explanation: "Cost of 1 pencil = ₹5 → 9 × ₹5 = ₹45." },
      { id: 3, question: "The radius of a circle is 14 cm. Find its area (π = 22/7).", options: [
        { id: 'A', text: '528 cm²', isCorrect: false },
        { id: 'B', text: '616 cm²', isCorrect: true },
        { id: 'C', text: '600 cm²', isCorrect: false },
        { id: 'D', text: '490 cm²', isCorrect: false }
      ], explanation: "Area = (22/7)×14×14 = 616 cm²." },
      { id: 4, question: "If (x − 3)² = 16, values of x are —", options: [
        { id: 'A', text: '7 and −1', isCorrect: true },
        { id: 'B', text: '4 and 2', isCorrect: false },
        { id: 'C', text: '6 and 3', isCorrect: false },
        { id: 'D', text: '−7 and 1', isCorrect: false }
      ], explanation: "x − 3 = ±4 → x = 7 or −1." },
      { id: 5, question: "Find the roots of x² − 5x + 6 = 0.", options: [
        { id: 'A', text: '2, 3', isCorrect: true },
        { id: 'B', text: '3, 4', isCorrect: false },
        { id: 'C', text: '1, 6', isCorrect: false },
        { id: 'D', text: '2, 4', isCorrect: false }
      ], explanation: "(x − 2)(x − 3) = 0 → x = 2, 3." },
      { id: 6, question: "A train travels 120 km in 3 hours. Speed = ?", options: [
        { id: 'A', text: '30 km/h', isCorrect: false },
        { id: 'B', text: '40 km/h', isCorrect: true },
        { id: 'C', text: '50 km/h', isCorrect: false },
        { id: 'D', text: '60 km/h', isCorrect: false }
      ], explanation: "120 ÷ 3 = 40 km/h." },
      { id: 7, question: "If sin A = 3/5, find cos A.", options: [
        { id: 'A', text: '4/5', isCorrect: true },
        { id: 'B', text: '5/4', isCorrect: false },
        { id: 'C', text: '3/4', isCorrect: false },
        { id: 'D', text: '1/2', isCorrect: false }
      ], explanation: "cosA = 4/5." },
      { id: 8, question: "Slope through (2,3) and (4,7) is —", options: [
        { id: 'A', text: '1', isCorrect: false },
        { id: 'B', text: '2', isCorrect: true },
        { id: 'C', text: '3', isCorrect: false },
        { id: 'D', text: '4', isCorrect: false }
      ], explanation: "(7−3)/(4−2) = 2." },
      { id: 9, question: "If A=[[1,2],[3,4]], det(A) = ?", options: [
        { id: 'A', text: '−2', isCorrect: true },
        { id: 'B', text: '2', isCorrect: false },
        { id: 'C', text: '0', isCorrect: false },
        { id: 'D', text: '1', isCorrect: false }
      ], explanation: "1×4 − 2×3 = −2." },
      { id: 10, question: "Differentiate f(x)=3x²+2x+5.", options: [
        { id: 'A', text: '6x + 2', isCorrect: true },
        { id: 'B', text: '3x + 2', isCorrect: false },
        { id: 'C', text: '6x + 5', isCorrect: false },
        { id: 'D', text: '2x + 3', isCorrect: false }
      ], explanation: "Derivative = 6x+2." },
    ],
    social: [
      { id: 1, question: "Who was the first Governor-General of India?", options: [
        { id: 'A', text: 'Lord Canning', isCorrect: false },
        { id: 'B', text: 'Lord Dalhousie', isCorrect: false },
        { id: 'C', text: 'Warren Hastings', isCorrect: true },
        { id: 'D', text: 'Lord Mountbatten', isCorrect: false }
      ], explanation: "Warren Hastings served from 1773 to 1785." },
      { id: 2, question: "Which is the longest river in the world?", options: [
        { id: 'A', text: 'Amazon River', isCorrect: false },
        { id: 'B', text: 'Ganga River', isCorrect: false },
        { id: 'C', text: 'Nile River', isCorrect: true },
        { id: 'D', text: 'Mississippi River', isCorrect: false }
      ], explanation: "Nile ≈ 6,650 km." },
      { id: 3, question: "Who is the ‘Father of the Indian Constitution’?", options: [
        { id: 'A', text: 'Mahatma Gandhi', isCorrect: false },
        { id: 'B', text: 'Jawaharlal Nehru', isCorrect: false },
        { id: 'C', text: 'Dr. B.R. Ambedkar', isCorrect: true },
        { id: 'D', text: 'Sardar Patel', isCorrect: false }
      ], explanation: "Chairman of the Drafting Committee." },
      { id: 4, question: "GDP stands for —", options: [
        { id: 'A', text: 'Gross Domestic Product', isCorrect: true },
        { id: 'B', text: 'Government Development Plan', isCorrect: false },
        { id: 'C', text: 'General Domestic Policy', isCorrect: false },
        { id: 'D', text: 'Growth Data Percentage', isCorrect: false }
      ], explanation: "Total value of goods/services in a year." },
      { id: 5, question: "Who led the Non-Cooperation Movement in 1920?", options: [
        { id: 'A', text: 'Jawaharlal Nehru', isCorrect: false },
        { id: 'B', text: 'Subhas Chandra Bose', isCorrect: false },
        { id: 'C', text: 'Mahatma Gandhi', isCorrect: true },
        { id: 'D', text: 'Bal Gangadhar Tilak', isCorrect: false }
      ], explanation: "Launched by Mahatma Gandhi in 1920." },
      { id: 6, question: "Which is the largest desert in the world?", options: [
        { id: 'A', text: 'Thar Desert', isCorrect: false },
        { id: 'B', text: 'Sahara Desert', isCorrect: true },
        { id: 'C', text: 'Gobi Desert', isCorrect: false },
        { id: 'D', text: 'Arabian Desert', isCorrect: false }
      ], explanation: "Sahara is the largest hot desert." },
      { id: 7, question: "India is a —", options: [
        { id: 'A', text: 'Democratic Republic', isCorrect: true },
        { id: 'B', text: 'Monarchy', isCorrect: false },
        { id: 'C', text: 'Dictatorship', isCorrect: false },
        { id: 'D', text: 'Communist State', isCorrect: false }
      ], explanation: "Elected representatives and head of state." },
      { id: 8, question: "Which layer contains the ozone layer?", options: [
        { id: 'A', text: 'Troposphere', isCorrect: false },
        { id: 'B', text: 'Stratosphere', isCorrect: true },
        { id: 'C', text: 'Mesosphere', isCorrect: false },
        { id: 'D', text: 'Thermosphere', isCorrect: false }
      ], explanation: "Ozone layer is in the stratosphere." },
      { id: 9, question: "Who was the last Mughal Emperor of India?", options: [
        { id: 'A', text: 'Akbar', isCorrect: false },
        { id: 'B', text: 'Shah Jahan', isCorrect: false },
        { id: 'C', text: 'Aurangzeb', isCorrect: false },
        { id: 'D', text: 'Bahadur Shah II', isCorrect: true }
      ], explanation: "Deposed in 1858 after the Revolt of 1857." },
      { id: 10, question: "What does ‘Inflation’ mean?", options: [
        { id: 'A', text: 'Increase in employment', isCorrect: false },
        { id: 'B', text: 'Increase in production', isCorrect: false },
        { id: 'C', text: 'Rise in the general price level', isCorrect: true },
        { id: 'D', text: 'Fall in money supply', isCorrect: false }
      ], explanation: "Sustained rise in overall prices." },
    ],
  }
  // Hoisted normalizer so it's available before effects run
  const DESIRED_COUNT = 10;
  function normalizeQuestions(qs) {
    const sanitized = (qs || []).filter(q => q && q.options && q.options.length >= 2);
    let out = sanitized.slice(0, DESIRED_COUNT).map((q, idx) => ({
      id: q.id ?? idx + 1,
      question: String(q.question || `Question ${idx + 1}`),
      options: q.options.map((opt, oi) => ({
        id: String(opt.id ?? String.fromCharCode(65 + oi)),
        text: String(opt.text ?? opt.label ?? `Option ${oi + 1}`),
        isCorrect: Boolean(opt.isCorrect || opt.correct)
      })),
      explanation: q.explanation || ""
    }));
    if (out.length < DESIRED_COUNT) {
      const need = DESIRED_COUNT - out.length;
      for (let i = 0; i < need; i++) {
        const n = out.length + 1;
        out.push({
          id: n,
          question: `Practice question ${n}`,
          options: [
            { id: 'A', text: 'Option 1', isCorrect: true },
            { id: 'B', text: 'Option 2', isCorrect: false },
            { id: 'C', text: 'Option 3', isCorrect: false },
            { id: 'D', text: 'Option 4', isCorrect: false },
          ],
          explanation: ""
        })
      }
    }
    return out.slice(0, DESIRED_COUNT);
  }
  const sid_map = function(){
    const key = (S_id || "").toLowerCase()
    switch (key){
      case "science":
              return "S_Q"
        case "english":
              return "E_Q";
      case "math":
              return "M_Q"
      default:
        return key

    }
  }
  useEffect(() => {
  // Refetch whenever subject changes
  if(!S_id){
    return;
  }
  const subjKey = (S_id || "").toLowerCase()
  console.log("[Quiz] Subject changed:", subjKey)
  // Immediately show local bank if available to avoid placeholder questions
  const localNow = normalizeQuestions(localQuestionBanks[subjKey] || [])
  if (localNow.length) {
    setQuestion(localNow)
    setCurrentQuestionIndex(0)
  }
  setIsLoading(true)
  let f = async()=>{
    console.log("phone",user.phone_no)
    let sid = sid_map()
    console.log("sid",sid)
    console.log("user",user)
  const response = await fetch("https://tatvab.onrender.com/getQuestion", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        phone_no: user?.phoneNumber || user?.phone_no,
        subjectId:sid ,
      }),
      
    });
    let data;
    try {
      data = await response.json()
    } catch (e) {
      data = { question: [], size: 0, ans: [] }
    }
    if(isLoading){
      const remote = normalizeQuestions(Array.isArray(data.question) ? data.question : [])
      const local = normalizeQuestions(localQuestionBanks[subjKey] || [])
      const merged = normalizeQuestions([...(remote||[]), ...(local||[])])
      setCurrentQuestionIndex(0)
      setallAns(Array.isArray(data.ans) ? data.ans : [])
      setQuestion(merged);
      setIsLoading(false)
    }
  }
  f()
  console.log("Call Ended")
  
}, [S_id]);


  const currentQuestion = questions && questions.length > 0 ? questions[Math.min(currentQuestionIndex, Math.max(0, questions.length - 1))] : null;
  const totalQuestions = Array.isArray(questions) ? questions.length : 0;
  const selectedAnswer = selectedAnswers[currentQuestionIndex];
  const isAnswered = selectedAnswer !== undefined;

  // Timer effect
  useEffect(() => {
    if (!quizCompleted && !showResult && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !isAnswered && !quizCompleted) {
      handleTimeUp();
    }
  }, [timeLeft, quizCompleted, showResult, isAnswered]);

  // Reset timer when question changes
  useEffect(() => {
    setTimeLeft(30);
    setShowResult(false);
  }, [currentQuestionIndex]);

  // Calculate score whenever answers change
  useEffect(() => {
    let correctCount = 0;
    Object.entries(selectedAnswers).forEach(([questionIndex, answerId]) => {
      const question = questions[parseInt(questionIndex)];
      const selectedOption = question.options.find(opt => opt.id === answerId);
      if (selectedOption && selectedOption.isCorrect) {
        correctCount++;
      }
    });
    setScore(correctCount);
  }, [selectedAnswers]);

  // Render placeholder AFTER all hooks to preserve hook order
  if (!totalQuestions || !currentQuestion) {
    return (
      <div className="max-w-2xl mx-auto p-6 bg-white min-h-screen">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-600">Preparing your quiz…</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 mb-6 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full animate-pulse" style={{ width: '40%' }}></div>
          </div>
        </div>
      </div>
    );
  }

  const handleAnswerSelect = (optionId) => {
  if (showResult) return; // Only block selection if result is shown

  setSelectedAnswers(prev => ({
    ...prev,
    [currentQuestionIndex]: optionId
  }));
};

  const handleSubmitAnswer = () => {
    // 
    console.log(allAns,"ams" ,selectedAnswer)
    const new_ans = [{...allAns}]
    console.log(selectedAnswer , new_ans)
    new_ans.push(selectedAnswer)
    setallAns(new_ans[0])
    
    // Check if the answer is correct
    const selectedOption = currentQuestion.options.find(opt => opt.id === selectedAnswer);
    const isCorrect = selectedOption && selectedOption.isCorrect;
    
    // Only update rewards if answer is correct
    if (isCorrect) {
      user.exp += 5;
      user.coins += 20;
      user.stars += 10;
      localStorage.setItem(`user_${user.phone_no}`,JSON.stringify(user))
    }
    
    // user = newUser()
    let phone_no = user.phone_no || user.phoneNumber
    
    fetch("https://tatvab.onrender.com/updateuser",{
      method : "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        phone_no: phone_no,
        subjectId:sid_map(),
        isCorrect: isCorrect
      }),
    });
    console.log(user)
    console.log(phone_no,sid_map(), 'isCorrect:', isCorrect)
    setShowResult(true);
  };

  

  const handleTimeUp = () => {
    if (!isAnswered) {
      setSelectedAnswers(prev => ({
        ...prev,
        [currentQuestionIndex]: null // Mark as timeout
      }));
    }
    setShowResult(true);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setShowResult(false);

    } else {
      setQuizCompleted(true);
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
      setShowResult(!!selectedAnswers[currentQuestionIndex - 1]);
    }
  };

  const handleRetryQuestion = () => {
    setSelectedAnswers(prev => {
      const newAnswers = { ...prev };
      delete newAnswers[currentQuestionIndex];
      return newAnswers;
    });
    setShowResult(false);
    setTimeLeft(30);
  };

  const handleRestartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setShowResult(false);
    setQuizCompleted(false);
    setTimeLeft(30);
    setScore(0);
  };

  const getOptionStyle = (option) => {
    if (!showResult) {
      return selectedAnswer === option.id 
        ? 'border-blue-500 bg-blue-50 shadow-md transform scale-105' 
        : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50';
    }
    
    if (option.isCorrect) {
      return 'border-green-500 bg-green-50 shadow-md';
    }
    
    if (selectedAnswer === option.id && !option.isCorrect) {
      return 'border-red-500 bg-red-50 shadow-md';
    }
    
    return 'border-gray-200 bg-gray-50';
  };

  const getOptionIcon = (option) => {
    if (!showResult) return null;
    
    if (option.isCorrect) {
      return <CheckCircle className="w-5 h-5 text-green-600" />;
    }
    
    if (selectedAnswer === option.id && !option.isCorrect) {
      return <XCircle className="w-5 h-5 text-red-600" />;
    }
    
    return null;
  };

  const getScoreColor = (percentage) => {
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-blue-600';
    if (percentage >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreMessage = (percentage) => {
    if (percentage >= 90) return 'Excellent! Outstanding performance! 🌟';
    if (percentage >= 80) return 'Great job! You did really well! 🎉';
    if (percentage >= 70) return 'Good work! Keep it up! 👍';
    if (percentage >= 60) return 'Not bad! Room for improvement. 📚';
    if (percentage >= 40) return 'You can do better! Keep practicing. 💪';
    return 'Don\'t give up! Practice makes perfect. 🎯';
  };

  // Quiz Results Screen
  if (quizCompleted) {
    // 
    fetch("https://tatvab.onrender.com/completed",{
      method : "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        phone_no: user?.phone_no || user?.phoneNumber,
        subjectId:sid_map() 
      }),
    });
    const percentage = Math.round((score / totalQuestions) * 100);
    
    return (
      <div className="max-w-2xl mx-auto p-6 bg-white min-h-screen">
        <div className="text-center">
          {/* Results Header */}
          <div className="mb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Trophy className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Quiz Completed!</h1>
            <p className="text-gray-600">Here are your results</p>
          </div>

          {/* Score Card */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 mb-8">
            <div className="text-6xl font-bold mb-4">
              <span className={getScoreColor(percentage)}>{score}</span>
              <span className="text-gray-400">/{totalQuestions}</span>
            </div>
            <div className="text-2xl font-bold mb-2">
              <span className={getScoreColor(percentage)}>{percentage}%</span>
            </div>
            <p className={`text-lg font-medium ${getScoreColor(percentage)}`}>
              {getScoreMessage(percentage)}
            </p>
          </div>

          {/* Detailed Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="text-2xl font-bold text-green-600 mb-1">{score}</div>
              <div className="text-sm text-green-700">Correct</div>
            </div>
            
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="text-2xl font-bold text-red-600 mb-1">{totalQuestions - score}</div>
              <div className="text-sm text-red-700">Incorrect</div>
            </div>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="text-2xl font-bold text-blue-600 mb-1">{percentage}%</div>
              <div className="text-sm text-blue-700">Accuracy</div>
            </div>
          </div>

          {/* Question Review */}
          <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
              <BookOpen className="w-5 h-5 mr-2" />
              Question Review
            </h3>
            <div className="space-y-3">
              {questions.map((question, index) => {
                const userAnswer = selectedAnswers[index];
                const correctOption = question.options.find(opt => opt.isCorrect);
                const userOption = question.options.find(opt => opt.id === userAnswer);
                const isCorrect = userOption && userOption.isCorrect;
                
                return (
                  <div key={question.id} className="flex items-center justify-between p-3 bg-white rounded border">
                    <div className="flex items-center space-x-3">
                      <span className="font-semibold text-gray-600">Q{index + 1}</span>
                      {isCorrect ? (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-600" />
                      )}
                      <span className="text-sm text-gray-700 truncate max-w-xs">
                        {question.question}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600">
                      {userAnswer ? `Your: ${userAnswer}` : 'Timeout'} | Correct: {correctOption.id}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            <button
              onClick={handleRestartQuiz}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 px-6 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-200 flex items-center justify-center space-x-2"
            >
              <RotateCcw className="w-5 h-5" />
              <span>Retake Quiz</span>
            </button>
            
            <button
              onClick={() => console.log('Go to home')}
              className="w-full bg-gray-500 hover:bg-gray-600 text-white py-4 px-6 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center space-x-2"
            >
              <Home className="w-5 h-5" />
              <span>Back to Home</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Main Quiz Interface
  return (
    <div className="max-w-2xl mx-auto p-6 bg-white min-h-screen">
      {/* Header */}
      <div className="mb-8">
        {/* Progress and Timer */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-gray-600">
            Question {currentQuestionIndex + 1} of {totalQuestions}
          </span>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Clock className="w-4 h-4" />
            <span className={`font-mono ${timeLeft <= 10 ? 'text-red-600 font-bold animate-pulse' : ''}`}>
              {String(Math.floor(timeLeft / 60)).padStart(2, '0')}:
              {String(timeLeft % 60).padStart(2, '0')}
            </span>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-3 mb-6 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-500"
            style={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}
          ></div>
        </div>

        {/* Score Display */}
        <div className="flex items-center justify-between bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg mb-6">
          <div className="flex items-center space-x-2">
            <Award className="w-5 h-5 text-yellow-500" />
            <span className="font-semibold text-gray-700">Score: {score}/{Object.keys(selectedAnswers).length}</span>
          </div>
          <div className="text-sm text-gray-600">
            Answered: {Object.keys(selectedAnswers).length}/{totalQuestions}
          </div>
        </div>

        {/* Question Navigation */}
        <div className="flex justify-center mb-4">
          <div className="flex space-x-1 overflow-x-auto pb-2">
            {questions.map((_, index) => {
              const isAnswered = selectedAnswers[index] !== undefined;
              const isCurrent = index === currentQuestionIndex;
              
              return (
                <button
                  key={index}
                  onClick={() => setCurrentQuestionIndex(index)}
                  className={`w-8 h-8 rounded-full text-xs font-bold transition-all ${
                    isCurrent
                      ? 'bg-blue-500 text-white shadow-lg scale-110'
                      : isAnswered
                      ? 'bg-green-100 text-green-700 border-2 border-green-300'
                      : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                  }`}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Question Section */}
      <div className="mb-8">
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-6 rounded-lg mb-6">
          <h2 className="text-xl font-bold mb-2">Question {currentQuestionIndex + 1}</h2>
          <p className="text-lg leading-relaxed">{currentQuestion.question}</p>
        </div>
      </div>

      {/* Options Section */}
      <div className="space-y-4 mb-8">
        {currentQuestion.options.map((option) => (
          <button
            key={option.id}
            onClick={() => handleAnswerSelect(option.id)}
            disabled={showResult}
            className={`w-full p-4 rounded-lg border-2 transition-all duration-200 text-left ${
              getOptionStyle(option)
            } ${showResult ? 'cursor-default' : 'cursor-pointer hover:shadow-md'}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="flex-shrink-0 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center font-semibold text-gray-700">
                  {option.id}
                </span>
                <span className="text-gray-800 font-medium">{option.text}</span>
              </div>
              {getOptionIcon(option)}
            </div>
          </button>
        ))}
      </div>

      {/* Result Section */}
      {showResult && (
        <div className="bg-gray-50 border rounded-lg p-6 mb-8">
          <div className="flex items-center mb-4">
            {selectedAnswer && currentQuestion.options.find(opt => opt.id === selectedAnswer)?.isCorrect ? (
              <>
                <CheckCircle className="w-6 h-6 text-green-600 mr-2" />
                <span className="text-green-600 font-bold text-lg">Correct! 🎉</span>
              </>
            ) : (
              <>
                <XCircle className="w-6 h-6 text-red-600 mr-2" />
                <span className="text-red-600 font-bold text-lg">
                  {selectedAnswer ? 'Incorrect' : 'Time\'s up!'} 😔
                </span>
              </>
            )}
          </div>
          
          {currentQuestion.explanation && (
            <div className="bg-white p-4 rounded border-l-4 border-blue-500">
              <h4 className="font-semibold text-gray-800 mb-2">Explanation:</h4>
              <p className="text-gray-700">{currentQuestion.explanation}</p>
            </div>
          )}
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex space-x-4">
        {/* Previous Button */}
        <button
          onClick={handlePrevQuestion}
          disabled={currentQuestionIndex === 0}
          className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
            currentQuestionIndex === 0
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-gray-500 hover:bg-gray-600 text-white'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>

        {/* Submit/Next Button */}
        {!showResult ? (
          <button
            disabled={!selectedAnswer}
            onClick={handleSubmitAnswer}
            className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all duration-200 ${
              selectedAnswer
                ? 'bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Submit Answer
          </button>
        ) : (
          <div className="flex-1 flex space-x-2">
            {currentQuestionIndex < totalQuestions - 1 ? (
              <button
                onClick={handleNextQuestion}
                className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <span>Next Question</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleNextQuestion}
                className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-green-600 hover:to-green-700 transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <Trophy className="w-4 h-4" />
                <span>Finish Quiz</span>
              </button>
            )}
            
            <button
              onClick={handleRetryQuestion}
              className="bg-gray-500 hover:bg-gray-600 text-white py-3 px-4 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Help Text */}
      <div className="mt-6 text-center">
        <p className="text-sm text-gray-500">
          {!selectedAnswer 
            ? 'Select an option to continue' 
            : !showResult 
            ? 'Click Submit to see the result' 
            : currentQuestionIndex < totalQuestions - 1 
            ? 'Click Next to continue' 
            : 'Click Finish to see your final score'
          }
        </p>
      </div>
    </div>
  );
};

export default Quiz;