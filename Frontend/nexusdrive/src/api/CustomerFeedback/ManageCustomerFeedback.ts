import axios from "axios";
import { toast } from "sonner";

export interface AddCustomerFeedback {

    customerName: string,
    customerFeedback: string,

}

export interface LoadCustomerFeedback {

    id:number,
    customerFeedbackName:string,
    customerFeedback:string,

}

export function ManageCustomerFeedback() {

    const AddCustomerFeedback = async (customerFeedbackData: AddCustomerFeedback, onSuccess?: () => void) => {

        console.log("call add customer feedback service");

        try {
            
            //send data to server side

            const response = await axios.post(

                "/api/client/addCustomerFeedback",
                customerFeedbackData

            );

            //send data to server side

            //get the response

            const data = response.data;

            //get the response

            //validation

            if(data.status == true){

                //if true

                if(data.message == "1"){

                    //success

                    console.log("add review success");

                    onSuccess && onSuccess();

                    toast.success("Thanks for supporting us with your valubale feedback");

                }else{

                    //error

                    toast.warning(data.message);

                }

            }else{

                //not true

                toast.warning(data.message);

            }

            //validation

        } catch (error) {

            if (axios.isAxiosError(error) && error.response && error.response.data) {

                toast.warning(error.response.data.message || "Categories loading fail");

                console.log("error on data receive on server" + error);

            } else {

                toast.error("Server error occured, Try again latter Or Contact Support");

                console.log("Network error: ", error);

            }
            
        }

    }

    const LoadCustomerFeedback = async (onSuccess?: (customerFeedbackLoadData:LoadCustomerFeedback[]) => void) => {

        console.log("Load customer feedback call");

        try {
            
            //send request to server side

            const response = await axios.post(

                "/api/client/loadAllCustomerFeedback"

            )

            //send request to server side

            //get data from response

            const data = response.data;

            //get data from response

            if(data.status == true){

                //if true

                if(data.message == "1") {

                    //if success

                    if(onSuccess){

                        const customerFeedbackData = data.customerFeedbackDataList;

                        onSuccess(customerFeedbackData);

                        console.log("feedbaks load success");

                    }

                }else{

                    //if not success

                    console.log(data.message);

                }

            }else{

                //if false

                console.log(data.message);

            }

        } catch (error) {
         
            if (axios.isAxiosError(error) && error.response && error.response.data) {                

                console.log("error on data receive on server" + error.response.data.message || "Categories loading fail");

            } else {                

                console.log("Network error: ", error);

            }
            
        }

    }

    return {addCustomerFeedbackService:AddCustomerFeedback, loadCustomerFeedbackService:LoadCustomerFeedback}

}