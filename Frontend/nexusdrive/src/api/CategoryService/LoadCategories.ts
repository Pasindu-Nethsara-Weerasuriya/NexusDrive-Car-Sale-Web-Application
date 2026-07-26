import { toast } from "sonner";
import axiosInstance from "../AxiosInstance/axiosInstance";
import axios from "axios";

export interface CategoryItem {

    catId: number | string,
    catName: string,

}

export function LoadCategoriesService() {

    //for catLoad

    const loadCategories = async (onSuccess?: (fetchedData: CategoryItem[]) => void) => {

        console.log("Load category service call");

        try {

            //send data to server and ge response

            const response = await axiosInstance.post(

                "/api/client/loadClientCategoryData",

            );

            //send data to server and ge response

            //get the data from response

            const data = response.data;

            //get the data from response

            //validation

            if (data.status == true) {

                //if status true

                if (data.message == "1") {

                    //if success

                    if (onSuccess) {

                        const categories = data.categoriesList;

                        onSuccess(categories);

                        console.log("Categories are: ", categories);

                    } else {                        

                        console.log("Categories are: ", data.message);

                    }

                } else {

                    //if not true and not success

                    console.log("Categories are: ", data.message);

                }

            } else {

                //if not true

                console.log("Categories are: ", data.message);

            }

            //validation

        } catch (error) {

            if (axios.isAxiosError(error) && error.response && error.response.data) {                

                console.log("error on data receive on server" + error.response.data.message || "Categories loading fail");

            } else {                

                console.log("Network error: ", error);

            }

        }

    }

    //for catLoad

    return { loadCategoriesService: loadCategories }

}