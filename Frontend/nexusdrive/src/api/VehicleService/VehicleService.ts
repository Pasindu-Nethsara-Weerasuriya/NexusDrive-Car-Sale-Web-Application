import axios from "axios";

export interface vehicleResponseData {

    id: number;
    vehicleName: string;
    brand: string;
    modelName: string;
    manufactureYear: string;
    price: string;
    vehicleQuantity: string,
    capacity: string;
    status: string;
    category: string;
    vehicalDesc: string;
    imagePath: string[];

};

export function ManageVehicle() {

    const loadAllVehicle = async (onSuccess?: (fetchData: vehicleResponseData[]) => void) => {

        console.log("vehicle laod all service call");

        try {

            //send data to get response

            const response = await axios.post(

                "/api/client/loadAllClientVehiclesData",

            );

            //send data to get response

            //get the data from response

            const data = response.data;

            //get the data from response

            //validation

            if (data.status == true) {

                //check if the status os true

                if (data.message == "1") {

                    //if success

                    console.log("vehicle data recived success");

                    const vehicleList = data.vehicleData;

                    if (onSuccess) {

                        onSuccess(vehicleList); //get the vehicle data from server side

                        console.log("vehicles are: ", vehicleList)

                    } else {

                       console.error("Vehicle loading failed:", data.message);

                    }

                } else {

                    //not success but true

                    console.error("Vehicle loading failed:", data.message);

                }

            } else {

                //if not true

                console.error("Vehicle loading failed:", data.message);

            }

            //validation

        } catch (error) {

            if (axios.isAxiosError(error) && error.response && error.response.data) {                

                console.log("error on data receive on server" + error.response.data.message || "Vehicle loading fail");

            } else {                

                console.log("Network error: ", error);

            }

        }

    }

    return { loadVehicles: loadAllVehicle }

}