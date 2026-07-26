import axios from "axios";
import { toast } from "sonner";

export interface AdminDataLoad{

    id:number | string,
    adminEmailAddress:string,

}

export interface AdminUpdateData{

    id:number,
    adminEmail:string,
    admiCurrentPassword:string,
    adminNewPassword:string,

}

export default function ManageAdminService(){

    //for admin load

    const loadAdminData = async (onSuccess?: (fetchData: AdminDataLoad[]) => void) => {

        console.log("load admin data service call")

        try {
            
            //send request to server side

            const response = await axios.post(

                "/api/loadAdminData"

            );

            //send request to server side

            //get the response

            const data = response.data;

            //get the response

            if(data.status == true){

                //if true

                if(data.message == "1"){

                    //if success

                    if(onSuccess){

                        const adminDataList = data.adminDataList;

                        onSuccess(adminDataList);

                        console.log("admin data received success: ",adminDataList);

                    }else{

                        toast.warning(data.message);

                    }

                }else{

                    //if not success

                    toast.warning(data.message);

                }

            }else{

                //if false

                toast.warning(data.message);

            }

            //validation

        } catch (error) {
            
            if (axios.isAxiosError(error) && error.response && error.response.data) {

                toast.warning(error.response.data.message || "Admin data loading fail");

                console.log("error on data receive on server" + error);

            } else {

                toast.error("Server error occured, Try again latter Or Contact Support");

                console.log("Network error: ", error);

            }

        }

    }

    //for admin load

    //for admin Update

    const updateAdminData = async (adminUpdateData:AdminUpdateData ,onSuccess?: () => void) => {

        console.log("admin update data call, "+adminUpdateData.id);

        try {
            
            //validation

            if(adminUpdateData.id == null ||adminUpdateData.id == 0){

                toast.warning("Admin can't find, Please login using old creadentials");

                return;
                
            }

            if(!adminUpdateData.adminEmail.trim()){

                toast.warning("Admin email can't find, Please login using old creadentials")

                return;

            }

            if(!adminUpdateData.admiCurrentPassword.trim()){

                toast.warning("Please enter youre current password");

                return;

            }

            if(!adminUpdateData.adminNewPassword.trim()){

                toast.warning("please enter youre new password for update")

                return;

            }

            if(adminUpdateData.admiCurrentPassword == adminUpdateData.adminNewPassword){

                toast.warning("Your new password can't be same as old password");

                return;

            }

            //validation

            //send request to server

            const response = await axios.post(

                "/api/updateAdminData",
                adminUpdateData

            );

            //send request to server

            //get the data from server response

            const data = response.data;

            //get the data from server response

            //validation

            if(data.status == true){

                //if true

                if(data.message == "1"){

                    //if success

                    console.log("admin data updated");

                    onSuccess && onSuccess();

                    toast.success("Admin password change successfully");

                }else{

                    //if not success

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

    //for admin Update

    return{loadAdminDataService:loadAdminData, adminUpdateDataService:updateAdminData};

}