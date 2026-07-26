//for send verification code

import { toast } from "sonner";
import axiosInstance from "../AxiosInstance/axiosInstance"
import axios from "axios";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

export interface UserVerificationCodeRequest {

    currentEmail: string,
    currentPassword: string,

}

export interface UserLoginData {

    verificationCode: string,
    emailAddress: string,
    password: string,

}

export function AuthService() {

    //admin verification code request

    const sendDataToGetVCode = async (userProfileVerifyData: UserVerificationCodeRequest, setLoading: (loading: boolean) => void, triggerLoginSlide: () => void) => {

        try {

            setLoading(true);

            //send request to the serverside

            const response = await axiosInstance.post(

                "/api/login",
                userProfileVerifyData,

            );

            //send request to the serverside

            // get the response from server side

            const data = response.data;

            console.log("Server response received,: ", data);

            // get the response from server side

            if (data !== null) {
                //if have data in response

                if (data.status == true) {

                    //if response is true

                    if (data.message == "1") {

                        //check if the message is 1(success)

                        triggerLoginSlide();


                    } else {

                        toast.warning(data.message);

                        console.log("error from server is: " + data.message);

                    }

                } else {

                    //if response not true

                    toast.warning(data.message);

                    console.log(data.message);

                }

            } else {

                //resposne is null

                toast.warning(data.message);

                console.log("Response data is null");


            }

        } catch (error) {

            if (axios.isAxiosError(error) && error.response && error.response.data) {

                toast.warning(error.response.data.message || "Authentication failed");

                console.log("error on send data to login" + error);

            } else {

                toast.error("Server error occured, Try again latter Or Contact Support");

                console.log("Network error: ", error);

            }

        } finally {

            setLoading(false);

        }

    }

    //admin verification code request

    //admin login account

    const loginToAccount = async (userLoginData: UserLoginData, setLoading: (loading: boolean) => void, onSuccess?: () => void) => {

        try {

            setLoading(true);

            //send request to the server

            const response = await axiosInstance.post(

                "/api/signIntoAccount",
                userLoginData,

            );

            //send request to the server

            //catch response from server side

            const data = response.data;

            //catch response from server side

            if (data !== null) {

                //check if the data is not null

                if (data.status == true) {

                    //if status os true

                    console.log("Admin Login successfully: ", data.message);

                    if (data.message == "1") {

                        toast.success("Welcome to NexusDrive Admin pannel");

                        console.log("after success: ", data.response)

                        //tempory cookie

                        //document.cookie = "auth_token=true; path=/; max-age=86400; SameSite=Strict";

                        //console.log("🔒 [COOKIE]: auth_token successfully set for Middleware.");

                        //tempory cookie

                        onSuccess && onSuccess();

                        console.log("redirect to dashboard");

                    } else {

                        //if not 1

                        toast.warning(data);

                    }

                } else {

                    //if status false

                    toast.warning(data.message);

                    console.log("server error for login is: " + data.message);

                }

            } else {

                //if null

                toast.warning(data.message);

                console.log("no data received from server side");

            }


        } catch (error) {

            if (axios.isAxiosError(error) && error.response && error.response.data) {

                toast.warning(error.response.data.message || "Authentication failed");

                console.log("error on send data to login" + error);

            } else {

                toast.error("Server error occured, Try again latter Or Contact Support");

                console.log("Network error: ", error);

            }


        } finally {

            setLoading(false);

        }

    }

    //admin login account

    //return statements

    return { sendDataToGetVerifucationCode: sendDataToGetVCode, getTheLoginDataforSend: loginToAccount }//for get auth code   

    //return statements

}


//for send verification code