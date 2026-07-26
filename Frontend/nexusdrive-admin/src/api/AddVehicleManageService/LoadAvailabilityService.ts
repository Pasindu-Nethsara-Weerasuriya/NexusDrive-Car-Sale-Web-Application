import { toast } from "sonner";
import axiosInstance from "../AxiosInstance/axiosInstance";
import axios from "axios";

export interface AvailableStatus {

    id: number | string,
    statusName: string,

}

export function LoadVehicleAvailabilities () {

    const loadVehicleAvailabilityService = async (onSuccess?:(fetchData:AvailableStatus[]) => void) => {

        console.log("Load vehical availabilities");

        try {
            
            //send data to server
    
            const response = await axiosInstance.post(

                "/api/loadVehicleAvailabilityData",                

            );
    
            //send data to server

            //get the data from response

            const data = response.data;

            //get the data from response

            //validations

            if(data != null){

                //if have data

                if(data.status == true){

                    //check if teh status is true

                    if(data.message == "1") {

                        console.log("data fetchSuccess");

                        //if all success

                        if(onSuccess){

                            const availabilityStatus = data.vehicleAvailabilityList;

                            onSuccess(availabilityStatus);

                            console.log("AvailabilityStatus are: ",availabilityStatus);

                        }else{

                            toast.warning(data.message);

                        }

                    }else{

                        console.log("not successs");

                        toast.warning(data.message);

                    }

                }else{

                    console.log("Status not true: LoadAvailablityService");

                    toast(data.message);

                }

            }else{

                console.log("Data not foude: loadAvailabilityService")

                toast.warning(data.message);

            }

            //validations

        } catch (error) {
            
            if (axios.isAxiosError(error) && error.response && error.response.data) {

                toast.warning(error.response.data.message || "Stock Allocation Status loading fail");

                console.log("error on data receive on server" + error);

            } else {

                toast.error("Server error occured, Try again latter Or Contact Support");

                console.log("Network error: ", error);

            }

        }

    };

    return {loadAvailabilities:loadVehicleAvailabilityService};

};
