"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { gsap } from "gsap";
import { validatePassword, validateVerificationCode, ValidEmailAddress } from "@/util/UserValidations";
import { toast } from "sonner";
import { AuthService } from "@/api/AdminLoginService/AdminAuthService";


export default function Home() {

  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [isOtpSent, setIsOtpSent] = useState(false);

  //for login

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  //for login

  //for verification code

  const [vCode, setVCode] = useState("");

  //for verification code

  // refs for gsap sliding
  const formWrapperRef = useRef(null);

  // handle secure login animation transition

  const triggerLoginSlide = () => {

    gsap.to(formWrapperRef.current, {

      xPercent: -50, // Move 50% to show the second form

      duration: 0.6,

      ease: "power3.inOut",

      onComplete: () => {

        setLoading(false);

        setIsOtpSent(true);

      }

    });

  };

  //for login

  const requestVCode = () => {

    //validations

    const emailValidationError = ValidEmailAddress(email);

    const passwordValidationError = validatePassword(password);

    if (emailValidationError) {

      toast.error(emailValidationError);

      return;

    }

    if (passwordValidationError) {

      toast.error(passwordValidationError);

      return;

    }

    //validations

    setLoading(true); //set the animation

    const getAuthData = AuthService();

    //for vCode request

    const requestVerificationCode = getAuthData.sendDataToGetVerifucationCode;

    requestVerificationCode(

      {

        currentEmail: email,
        currentPassword: password,

      },

      setLoading,
      triggerLoginSlide,

    );

    //for vCode request    

  };

  const handleAdminLogin = () => {            

    //validations

    const vCodeValidationError = validateVerificationCode(vCode);

    if (vCodeValidationError) {

      toast.error(vCodeValidationError);

      return;

    }

    //validations

    //for loginToAccount

    const getAuthData = AuthService();

    const loginToAccount = getAuthData.getTheLoginDataforSend;

    loginToAccount(

      {

        verificationCode: vCode,
        emailAddress: email,
        password:password,      

      },

      setLoading,

      () =>{

        console.log("data call successfull");

        router.push("/dashboard");

      }

    );    

    //for loginToAccount

  }

  //for login

  return (

    <>

      {/* main container */}

      <div className="flex flex-col p-4 bg-[#0F1424] h-screen justify-center items-center relative overflow-hidden font-jakarta">

        {/* Premium Ambient Background Blur Nodes */}

        <div className="absolute w-[350px] h-[350px] bg-[#4F46E5]/10 rounded-full blur-[100px] top-[-10%] left-[-10%] pointer-events-none" />

        <div className="absolute w-[350px] h-[350px] bg-[#A855F7]/10 rounded-full blur-[100px] bottom-[-10%] right-[-10%] pointer-events-none" />

        {/* second container */}

        <div className="flex flex-row w-full justify-center items-center p-3 z-10">

          {/* login box - FIXED WIDTH WITH OVERFLOW HIDDEN (P-8 REMOVED FROM HERE TO FIX UI BUG) */}

          <div className="flex flex-col bg-[#1E293B]/40 border border-gray-800 backdrop-blur-md rounded-[12px] w-full max-w-lg shadow-2xl overflow-hidden">

            {/* sliding container holding both step views */}

            <div ref={formWrapperRef} className="flex w-[200%]">

              {/* EMAIL & PASSWORD ACCESS */}

              <div className="w-1/2 flex flex-col gap-6 p-8"> {/* ADDED P-8 HERE */}

                {/* heading */}

                <div className="flex flex-col w-full gap-2 text-center lg:text-left">

                  <span className="text-[#A855F7] font-sync font-bold tracking-widest text-[10px] uppercase"> Control Center Auth</span>

                  <h1 className="text-[28px] font-sync font-bold text-white tracking-wider uppercase">Admin Login</h1>

                  <span className="text-[13px] text-gray-400 font-jakarta leading-relaxed">Access your administrative dashboard and vehicle listings.</span>

                </div>

                {/* heading */}

                {/* login fields */}

                <form className="flex flex-col gap-5">

                  {/* email address */}

                  <div className="flex flex-col w-full gap-2">

                    <label className="text-xs font-sync text-gray-400 tracking-wider uppercase">Email Address</label>

                    <input type="email" onChange={(textevent) => { setEmail(textevent.target.value.toLowerCase()) }} placeholder="admin@nexusdrive.com" className="w-full bg-[#0F1424] border border-gray-800 focus:border-[#A855F7] outline-hidden text-[#E2E8F0] px-4 h-11 rounded-[6px] text-sm transition-all duration-300" required />

                  </div>

                  {/* email address */}

                  {/* password access key */}

                  <div className="flex flex-col w-full gap-2">

                    <label className="text-xs font-sync text-gray-400 tracking-wider uppercase">Access Password</label>

                    <input type="password" onChange={(textevent) => { setPassword(textevent.target.value) }} placeholder="••••••••" className="w-full bg-[#0F1424] border border-gray-800 focus:border-[#A855F7] outline-hidden text-[#E2E8F0] px-4 h-11 rounded-[6px] text-sm transition-all duration-300" required />

                  </div>

                  {/* password access key */}

                  {/* Action Button */}

                  <button type="button" onClick={requestVCode} disabled={loading} className="w-full mt-2 bg-linear-to-r from-[#4F46E5] to-[#A855F7] text-white font-sync font-bold tracking-wider h-11 rounded-[6px] hover:shadow-lg hover:opacity-90 active:scale-[0.99] transition-all duration-300 cursor-pointer text-xs">{loading ? "AUTHENTICATING..." : "SECURE LOGIN"}</button>

                </form>

                {/* login fields */}

              </div>

              {/* EMAIL & PASSWORD ACCESS */}


              {/* 2FA VERIFICATION CODE */}

              <div className="w-1/2 flex flex-col gap-6 p-8">

                {/* verification heading */}

                <div className="flex flex-col w-full gap-2 text-center lg:text-left">

                  <span className="text-[#4F46E5] font-sync font-bold tracking-widest text-[10px] uppercase">Identity Verification</span>

                  <h1 className="text-[28px] font-sync font-bold text-white tracking-wider uppercase">Enter OTP</h1>

                  <span className="text-[13px] text-gray-400 font-jakarta leading-relaxed">A secure 6-digit verification code has been sent to your email.</span>

                </div>

                {/* verification heading */}

                {/* otp entry fields */}

                <form className="flex flex-col gap-5">

                  {/* verification code input */}

                  <div className="flex flex-col w-full gap-2">

                    <label className="text-xs font-sync text-gray-400 tracking-wider uppercase">Security Code</label>

                    <input type="text" onChange={(textevent) => { setVCode(textevent.target.value) }} placeholder="000000" maxLength={6} className="w-full bg-[#0F1424] border border-gray-800 focus:border-[#4F46E5] outline-hidden text-[#E2E8F0] px-4 h-11 rounded-[6px] text-sm transition-all duration-300 text-center text-lg font-bold tracking-[10px]" required />

                  </div>

                  {/* verification code input */}

                  {/* OTP Expiry Warning Note */}

                  <div className="text-center text-[11px] text-amber-500/80 bg-amber-500/5 border border-amber-500/10 py-2 rounded-[6px] font-jakarta">

                    ⚠️ This security code is temporary and will expire in <span className="font-bold text-amber-400">3 minutes</span>.

                  </div>

                  {/* OTP Expiry Warning Note */}

                  {/* Action Button */}

                  <button onClick={handleAdminLogin} disabled={loading} type="button" className="w-full mt-1 bg-linear-to-r from-[#A855F7] to-[#4F46E5] text-white font-sync font-bold tracking-wider h-11 rounded-[6px] hover:shadow-lg hover:opacity-90 active:scale-[0.99] transition-all duration-300 cursor-pointer text-xs">{loading ? "VERIFYING..." : "VERIFY & PROCEED"}</button>

                </form>

                {/* otp entry fields */}

              </div>

              {/* 2FA VERIFICATION CODE */}

            </div>

            {/* sliding container holding both step views */}

          </div>

          {/* login box */}

        </div>

        {/* second container */}

        {/* Brand System Label Bottom */}

        <div className="text-center mt-4 text-[10px] font-sync text-gray-600 tracking-widest uppercase z-10">Life System Incorporated © 2026</div>

      </div>

      {/* main container */}

    </>

  );

}