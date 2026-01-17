'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter, useRouter as useNextRouter } from 'next/navigation';
import { Mail, Lock, User, Briefcase, Facebook, Chrome } from 'lucide-react';

// --- Type definition for the Auth Mode ---
type AuthMode = 'login' | 'register';
type UserType = 'homeowner' | 'jobber';

// --- Main Auth Component ---
export default function AuthPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  // Initialize mode based on URL query, default to 'login'
  const initialMode: AuthMode = (searchParams.get('mode') === 'register' ? 'register' : 'login');
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [userType, setUserType] = useState<UserType>('homeowner'); // Default selection
  
  // Keep state synchronized with URL for correct deep linking
  useEffect(() => {
    const urlMode: AuthMode = (searchParams.get('mode') === 'register' ? 'register' : 'login');
    setMode(urlMode);
  }, [searchParams]);

  // Handler to switch between Login and Register views
  const switchMode = (newMode: AuthMode) => {
    setMode(newMode);
    router.push(`/auth?mode=${newMode}`);
  };

  // --- Login Form Component (Internal) ---
  const LoginForm = () => (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-800">Welcome Back</h2>
      <p className="text-gray-500">Sign in to book a service or view your requests.</p>

      {/* Social Logins */}
      <div className="flex gap-4">
        <button className="flex-1 flex items-center justify-center gap-2 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition">
            <Chrome className="w-5 h-5 text-red-500" /> Google
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition">
            <Facebook className="w-5 h-5 text-blue-600" /> Facebook
        </button>
      </div>

      <div className="flex items-center">
        <div className="grow border-t border-gray-200"></div>
        <span className="shrink mx-4 text-gray-400 text-sm">or continue with email</span>
        <div className="grow border-t border-gray-200"></div>
      </div>

      {/* Email Input */}
      <div className="relative">
        <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input 
          type="email" 
          placeholder="Email Address" 
          className="w-full p-4 pl-12 border border-gray-300 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 transition"
        />
      </div>

      {/* Password Input */}
      <div className="relative">
        <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input 
          type="password" 
          placeholder="Password" 
          className="w-full p-4 pl-12 border border-gray-300 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 transition"
        />
      </div>

      <button className="w-full bg-emerald-500 text-white py-4 rounded-xl font-semibold hover:bg-emerald-600 transition shadow-lg">
        Sign In
      </button>

      <p className="text-center text-sm text-gray-500">
        Don't have an account? 
        <button onClick={() => switchMode('register')} className="text-rose-500 font-semibold ml-1 hover:text-rose-600">
          Create Account
        </button>
      </p>
    </div>
  );

// Inside app/auth/page.tsx, replace the current RegisterForm function definition:

const RegisterForm = () => {
    // Add state for file management
    const [profileImage, setProfileImage] = useState<string | null>(null);
    const [userType, setUserType] = useState<UserType>('homeowner'); // Reuse existing state

    // Handler for file selection
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            // Create a local URL to show the preview immediately
            setProfileImage(URL.createObjectURL(file));
            // In a real application, you would store the 'file' object (e.g., in another state or form data) 
            // to upload it to your server later.
        }
    };
    
    // Handler to switch between Login and Register views (assumes it is available from the parent scope)
    const switchMode = (newMode: AuthMode) => {
      // Logic to change the URL query parameter
      // This function needs access to router.push or similar method from the main AuthPage component's scope
      const router = useNextRouter(); // Use the Next.js router hook here
      router.push(`/auth?mode=${newMode}`);
    };


    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-800">Create Account</h2>
            <p className="text-gray-500">Join Homiwel today, as a user or a service provider.</p>

            {/* --- User Type Toggle (Jobber vs. Homeowner) --- */}
            <div className="p-1 bg-gray-100 rounded-xl flex shadow-inner">
                <button 
                onClick={() => setUserType('homeowner')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition ${userType === 'homeowner' ? 'bg-white text-emerald-600 shadow-md' : 'text-gray-500 hover:text-gray-700'}`}
                >
                <User className="w-5 h-5" /> Hire Services
                </button>
                <button 
                onClick={() => setUserType('jobber')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition ${userType === 'jobber' ? 'bg-white text-rose-600 shadow-md' : 'text-gray-500 hover:text-gray-700'}`}
                >
                <Briefcase className="w-5 h-5" /> Offer Services
                </button>
            </div>
            {/* --- End Toggle --- */}
            
            {/* --- NEW: Profile Picture Upload Section (Visible for Jobber) --- */}
            {userType === 'jobber' && (
                <div className="pt-4 border-t border-gray-100">
                    <label htmlFor="profile-upload" className="block text-sm font-semibold text-gray-700 mb-2">
                        Upload Professional Photo (Crucial for Jobbers)
                    </label>
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-gray-200 border border-gray-300 overflow-hidden flex items-center justify-center">
                            {profileImage ? (
                                <img src={profileImage} alt="Profile Preview" className="w-full h-full object-cover" />
                            ) : (
                                <User className="w-8 h-8 text-gray-500" />
                            )}
                        </div>
                        <input
                            id="profile-upload"
                            type="file"
                            accept="image/png, image/jpeg"
                            onChange={handleImageChange}
                            className="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100 transition"
                        />
                    </div>
                </div>
            )}
            {/* --- End Image Upload --- */}

            {/* Name Input */}
            <div className="relative">
                <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input 
                type="text" 
                placeholder="Full Name" 
                className="w-full p-4 pl-12 border border-gray-300 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 transition"
                />
            </div>
            
            {/* Email Input */}
            <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full p-4 pl-12 border border-gray-300 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 transition"
                />
            </div>

            {/* Password Input */}
            <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input 
                type="password" 
                placeholder="Set Password" 
                className="w-full p-4 pl-12 border border-gray-300 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 transition"
                />
            </div>
            
            <button className={`w-full py-4 rounded-xl font-semibold transition shadow-lg 
            ${userType === 'jobber' ? 'bg-rose-500 hover:bg-rose-600' : 'bg-emerald-500 hover:bg-emerald-600'} text-white`
            }>
                Register Account
            </button>

            <p className="text-center text-sm text-gray-500">
                Already have an account? 
                <button onClick={() => switchMode('login')} className="text-emerald-500 font-semibold ml-1 hover:text-emerald-600">
                Sign In
                </button>
            </p>
        </div>
    );
};

  // --- Main Render (Split Screen) ---
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-white">
      
      {/* Left Side: Form */}
      <div className="flex items-center justify-center p-8 md:p-16 lg:p-24">
        <div className="w-full max-w-md">
          {mode === 'login' ? <LoginForm /> : <RegisterForm />}
        </div>
      </div>

      {/* Right Side: Visual & Branding (Innovative Background) */}
      <div className="hidden lg:flex items-center justify-center bg-emerald-50 p-10 relative overflow-hidden">
        
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose-200 rounded-full blur-3xl opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-200 rounded-full blur-3xl opacity-30 transform -translate-x-1/2 translate-y-1/2"></div>

        {/* Central Content */}
        <div className="text-center text-gray-800 z-10 p-8 bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl max-w-sm">
          <h3 className="text-4xl font-black mb-3">
            <span className="text-emerald-500">Homi</span><span className="text-rose-500">wel</span>
          </h3>
          <p className="text-xl font-medium mb-4">
            {mode === 'login' ? "Access trusted services with ease." : "Start building your legacy today."}
          </p>
          <img 
            src={mode === 'login' ? "/images/auth-login-placeholder.svg" : "/images/auth-register-placeholder.svg"} 
            alt="Illustration" 
            className="mt-6 w-full h-auto max-h-64 object-contain"
          />
        </div>
      </div>
    </div>
  );
}