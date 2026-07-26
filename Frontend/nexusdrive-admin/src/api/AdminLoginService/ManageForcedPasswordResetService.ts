import axios from "axios";
import { toast } from "sonner";

export interface ForcedResetService {

    adminEmailAddress:string,
    newPassword:string,
    confirmPassword:string,

}

export default function ManageFOrcedPasswordResetService() {

    const forcedPasswordReset = async (passwordResetData:ForcedResetService ,onSuccess?: () => void) => {

        console.log("forced password reset service call");

        //valudation

        if(!passwordResetData.adminEmailAddress.trim()){

            toast.warning("Please login to account before reset password");

            return;

        }

        if(!passwordResetData.newPassword.trim()){

            toast.warning("Please enter the new password");

            return;

        }

        if(!passwordResetData.confirmPassword.trim()){

            toast.warning("Please confirm youre new password");

            return;

        }

        if(passwordResetData.confirmPassword != passwordResetData.newPassword){

            toast.warning("Password mismatch: Please check youre new password and confirm password fields");

            return;

        }

        //valudation

        try {
            
            //send data to server side

            const response = await axios.post(

                "/api/forcedResetPassword",
                passwordResetData,

            )

            //send data to server side

            //get the data from response

            const data = response.data;

            //get the data from response

            //validation

            if(data.status == true){

                //if true

                if(data.message == "1"){

                    //if success
                    
                    onSuccess && onSuccess();

                    toast.success("Admin password reset successfully");

                }else{

                    //if false

                    toast.warning(data.message);

                }

            }else{

                //if false

                toast.warning(data.message);

            }

            //validation

        } catch (error) {
            
            if (axios.isAxiosError(error) && error.response && error.response.data) {

                toast.warning(error.response.data.message || "Admin data updating fail");

                console.log("error on data receive on server" + error);

            } else {

                toast.error("Server error occured, Try again latter Or Contact Support");

                console.log("Network error: ", error);

            }

        }

    }

    return { passwordForcedResetService: forcedPasswordReset }

}