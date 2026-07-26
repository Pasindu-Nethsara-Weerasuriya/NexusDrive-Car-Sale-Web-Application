import axios from "axios";
import { toast } from "sonner";

export interface VehicleData {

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

};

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

export interface vehicleUpdateData {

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

};

export interface vehicleDeleteRequest{

    id:number;

};

export function ManageVehicle() {

    const addNewVehicle = async (vehicleFormData: VehicleData, imageFile: File | null, onSuccess?: () => void) => {

        console.log("Call the addVehicleServicets");

        try {

            //create dynamic form data to send data to server

            //validations

            if (!imageFile) {

                //if image file have


                toast.warning("Please insert vehicle image");

                return;


            }

            if (!vehicleFormData.vehicleName.trim()) {

                toast.warning("Please add the vehicle name");

                return;

            }

            if (vehicleFormData.vehicleName.length < 5 || vehicleFormData.vehicleName.length > 100) {

                toast.warning("Vehicle name must be between 5 - 100 characters only");

                return;

            }

            if (!vehicleFormData.brand.trim()) {

                toast.warning("Please add the vehicle brand");

                return;

            }

            if (vehicleFormData.brand.length < 2 || vehicleFormData.brand.length > 100) {

                toast.warning("Vehicle brand must be between 2 - 100 characters only");

                return;

            }

            if (!vehicleFormData.modelName.trim()) {

                toast.warning("Please add the vehicle model name");

                return;

            }

            if (vehicleFormData.modelName.length < 2 || vehicleFormData.modelName.length > 100) {

                toast.warning("Vehicle model must be between 2 - 100 characters only");

                return;

            }

            if (!vehicleFormData.category || vehicleFormData.category === "0") {

                toast.warning("Vehicle category can't be empty");

                return;

            }

            if (!vehicleFormData.manufactureYear.trim() || vehicleFormData.manufactureYear <= "0") {

                toast.warning("Please add the vehicle manufacture year");

                return;

            }

            if (!vehicleFormData.capacity.trim() || vehicleFormData.capacity <= "0") {

                toast.warning("Please add the valid vehicle capacity");

                return;

            }

            if (!vehicleFormData.price.trim() || vehicleFormData.price <= "0") {

                toast.warning("Please add the valid vehicle selling price");

                return;

            }

            if (!vehicleFormData.vehicleQuantity.trim() || vehicleFormData.vehicleQuantity <= "0") {

                toast.warning("Please add the valid vehicle quantity");

                return;

            }

            if (!vehicleFormData.status.trim() || vehicleFormData.status === "0") {

                toast.warning("Please select the vehicle availability");

                return;

            }

            if (!vehicleFormData.vehicalDesc.trim()) {

                toast.warning("Vehicle description can't be empty");

                return;

            }

            if (vehicleFormData.vehicalDesc.length < 8 || vehicleFormData.vehicalDesc.length > 400) {

                toast.warning("Vehicle description must be between 8 - 400 characters only");

                return;

            }

            //validations

            const serverFormData = new FormData();

            serverFormData.append("vehicleName", vehicleFormData.vehicleName);
            serverFormData.append("brand", vehicleFormData.brand);
            serverFormData.append("modelName", vehicleFormData.modelName);
            serverFormData.append("category", vehicleFormData.category);
            serverFormData.append("manufactureYear", vehicleFormData.manufactureYear);
            serverFormData.append("capacity", vehicleFormData.capacity);
            serverFormData.append("price", vehicleFormData.price);
            serverFormData.append("vehicleQuantity", vehicleFormData.vehicleQuantity);
            serverFormData.append("status", vehicleFormData.status);
            serverFormData.append("vehicleDesc", vehicleFormData.vehicalDesc);
            serverFormData.append("vehicleImage", imageFile);

            //create dynamic form data to send data to server            

            //send data to server side

            const response = await axios.post(

                "/api/addNewVehicle",
                serverFormData, //send form data to server side

                {

                    headers: {

                        "Content-Type": "multipart/form-data", //send the images with the data to server

                    }

                },

            );

            //send data to server side

            //get the response from server

            const data = response.data;

            //get the response from server

            //validation

            if (data != null) {

                //if data not null

                console.log("response received from server:addNewVehicleService");

                if (data.status == true) {

                    //status is true

                    console.log("status is true:addNewVehicleService");

                    if (data.message == "1") {

                        console.log("response received and add vehicle succcess::addNewVehicleService ", data.message);

                        onSuccess && onSuccess();

                        toast.success(`${vehicleFormData.vehicleName} added successfully`)



                    } else {

                        //if not success

                        toast.warning(data.message);

                    }

                } else {

                    //status false

                    console.log("status false:addNewVehicleService");

                    toast.warning(data.message);

                }

            } else {

                //if data null

                console.log("no response received:addNewVehicleService");

                toast.warning(data.message);

            }

            //validation

        } catch (error) {

            if (axios.isAxiosError(error) && error.response && error.response.data) {

                toast.warning(error.response.data.message || "New vehicle adding fail");

                console.log("error on data receive on server" + error);

            } else {

                toast.error("Server error occured, Try again latter Or Contact Support");

                console.log("Network error: ", error);

            }

        };

    };

    const loadAllVehicle = async (onSuccess?: (fetchData: vehicleResponseData[]) => void) => {

        console.log("vehicle laod all service call");

        try {

            //send data to get response

            const response = await axios.post(

                "/api/loadAllVehiclesData",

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

                        toast.warning(data.message);

                    }

                } else {

                    //not success but true

                    toast.warning(data.message);

                }

            } else {

                //if not true

                toast.warning(data.message);

            }

            //validation

        } catch (error) {

            if (axios.isAxiosError(error) && error.response && error.response.data) {

                toast.warning(error.response.data.message || "Vehicle loading fail");

                console.log("error on data receive on server" + error);

            } else {

                toast.error("Server error occured, Try again latter Or Contact Support");

                console.log("Network error: ", error);

            }

        }

    }

    const updateVehicle = async (vehicleUpdateData: vehicleUpdateData, imageFile: File | null, onSuccess?: () => void) => {

        console.log("update vehicle data call");

        try {

            //create dynamic form data to send data to server

            //validations

            if (!imageFile) {

                //if image file have


                toast.warning("Please insert vehicle image");

                return;


            }

            if (vehicleUpdateData.id == null || vehicleUpdateData.id == 0) {

                toast.warning("Please select product to update");

                return;

            }

            if (!vehicleUpdateData.vehicleName.trim()) {

                toast.warning("Please add the vehicle name");

                return;

            }

            if (vehicleUpdateData.vehicleName.length < 5 || vehicleUpdateData.vehicleName.length > 100) {

                toast.warning("Vehicle name must be between 5 - 100 characters only");

                return;

            }

            if (!vehicleUpdateData.brand.trim()) {

                toast.warning("Please add the vehicle brand");

                return;

            }

            if (vehicleUpdateData.brand.length < 2 || vehicleUpdateData.brand.length > 100) {

                toast.warning("Vehicle brand must be between 2 - 100 characters only");

                return;

            }

            if (!vehicleUpdateData.modelName.trim()) {

                toast.warning("Please add the vehicle model name");

                return;

            }

            if (vehicleUpdateData.modelName.length < 2 || vehicleUpdateData.modelName.length > 100) {

                toast.warning("Vehicle model must be between 2 - 100 characters only");

                return;

            }

            if (!vehicleUpdateData.category || vehicleUpdateData.category === "0") {

                toast.warning("Vehicle category can't be empty");

                return;

            }

            if (!vehicleUpdateData.manufactureYear.trim() || vehicleUpdateData.manufactureYear <= "0") {

                toast.warning("Please add the vehicle manufacture year");

                return;

            }

            if (!vehicleUpdateData.capacity.trim() || vehicleUpdateData.capacity <= "0") {

                toast.warning("Please add the valid vehicle capacity");

                return;

            }

            if (!vehicleUpdateData.price.trim() || vehicleUpdateData.price <= "0") {

                toast.warning("Please add the valid vehicle selling price");

                return;

            }

            if (!vehicleUpdateData.vehicleQuantity.trim() || vehicleUpdateData.vehicleQuantity <= "0") {

                toast.warning("Please add the valid vehicle quantity");

                return;

            }

            if (!vehicleUpdateData.status.trim() || vehicleUpdateData.status === "0") {

                toast.warning("Please select the vehicle availability");

                return;

            }

            if (!vehicleUpdateData.vehicalDesc.trim()) {

                toast.warning("Vehicle description can't be empty");

                return;

            }

            if (vehicleUpdateData.vehicalDesc.length < 8 || vehicleUpdateData.vehicalDesc.length > 400) {

                toast.warning("Vehicle description must be between 8 - 400 characters only");

                return;

            }

            //validations

            const serverFormData = new FormData();

            serverFormData.append("vehicleId", String(vehicleUpdateData.id));
            serverFormData.append("vehicleName", vehicleUpdateData.vehicleName);
            serverFormData.append("brand", vehicleUpdateData.brand);
            serverFormData.append("modelName", vehicleUpdateData.modelName);
            serverFormData.append("category", vehicleUpdateData.category);
            serverFormData.append("manufactureYear", vehicleUpdateData.manufactureYear);
            serverFormData.append("capacity", vehicleUpdateData.capacity);
            serverFormData.append("price", vehicleUpdateData.price);
            serverFormData.append("vehicleQuantity", vehicleUpdateData.vehicleQuantity);
            serverFormData.append("status", vehicleUpdateData.status);
            serverFormData.append("vehicleDesc", vehicleUpdateData.vehicalDesc);
            serverFormData.append("vehicleImage", imageFile);

            //create dynamic form data to send data to server 

            //send data to server side

            const response = await axios.post(

                "/api/updateVehicle",
                serverFormData,

                {

                    headers: {

                        "Content-Type": "multipart/form-data",

                    }

                }

            );

            //send data to server side

            //get the responce from server

            const data = response.data;

            //get the responce from server

            //validation

            if (data.status == true) {

                //if status true

                console.log("data is true in update vehicle service");

                if (data.message == "1") {

                    //if success

                    onSuccess && onSuccess();

                    toast.success(`${vehicleUpdateData.vehicleName} Updated successfully`)


                } else {

                    //if not success

                    toast.warning(data.message);

                }

            } else {

                //status false

                toast.warning(data.message);

            }

            //validation

        } catch (error) {

            if (axios.isAxiosError(error) && error.response && error.response.data) {

                toast.warning(error.response.data.message || "Update vehicle fail");

                console.log("error on data receive on server" + error);

            } else {

                toast.error("Server error occured, Try again latter Or Contact Support");

                console.log("Network error: ", error);

            }

        }

    }

    const deleteVehicle = async (vehicleDeleteData:vehicleDeleteRequest,onSuccess?: () => void) => {

        console.log("vehicle delete call success");

        try {
            
            //validations

            if (vehicleDeleteData.id == null || vehicleDeleteData.id == 0) {

                toast.warning("Please select product to delete");

                return;

            }

            //validations

            //send data to server side

            const response = await axios.post(

                "/api/deleteVehicle",
                vehicleDeleteData,

            )

            //get the response from server

            const data = response.data;

            //get the response from server

            //validation

            if(data.status == true){

                //check if the status is true

                if(data.message == "1"){

                    //if success

                    toast.success("Vehicle deleted successfully");

                    onSuccess && onSuccess();

                }else{

                    //true but not success

                    toast.warning(data.message);

                }

            }else{

                //if false

                toast.warning(data.message);

            }

            //validation

            //send data to server side

        } catch (error) {
            
            if (axios.isAxiosError(error) && error.response && error.response.data) {

                toast.warning(error.response.data.message || "Delete vehicle request failed");
                console.log("error on data receive on server: " + error);

            } else {

                toast.error("Server error occurred, Try again later Or Contact Support");
                console.log("Network error: ", error);

            }

        }

    }

    return { addNewVehicleService: addNewVehicle, loadVehicles: loadAllVehicle, updateVehicleService: updateVehicle, deleteVehicleService:deleteVehicle }

}