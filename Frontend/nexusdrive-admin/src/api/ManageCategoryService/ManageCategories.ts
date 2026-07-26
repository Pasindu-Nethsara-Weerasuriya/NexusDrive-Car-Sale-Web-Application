import { toast } from "sonner";
import axiosInstance from "../AxiosInstance/axiosInstance";
import axios from "axios";

export interface AddNewCategoriesData {

    catId: string,
    categoryName: string,

}

export interface DeleteCategory {

    catId: string,

}

export function ManageNewCategories() {

    //for add new categories

    const AddNewCategories = async (newCategoriesData: AddNewCategoriesData, onSuccess?: () => void) => {

        console.log("Category data is", newCategoriesData);

        try {

            //send data to server side

            const response = await axiosInstance.post(

                "/api/addNewCategory",
                newCategoriesData,

            );

            //send data to server side

            //get the data from response

            const data = response.data;

            //get the data from response

            if (data != null) {

                //if have data

                if (data.status == true) {

                    //if status true

                    console.log("consoledata from server is: ", data);

                    if (data.message == "1") {

                        toast.success("New Category successfully added");

                        onSuccess && onSuccess();

                    } else {

                        //if not 1

                        console.log("message ot success")

                        toast.warning(data.message);

                    }

                } else {

                    //status false

                    console.log("Status false")

                    toast.warning(data.message);

                }

            } else {

                //no data come from response

                console.log("No data came from response");
                toast.warning(data.message);

            }

        } catch (error) {

            if (axios.isAxiosError(error) && error.response && error.response.data) {

                toast.warning(error.response.data.message || "New category adding fail");

                console.log("error on send data to save cat" + error);

            } else {

                toast.error("Server error occured, Try again latter Or Contact Support");

                console.log("Network error: ", error);

            }
        }

    }

    //for add new categories

    //for deleteCategories

    const DeleteCategory = async (deleteCategoryData: DeleteCategory, onSuccess?: () => void) => {

        console.log("Delete category call")

        //delete confiremation message

        if(!confirm ("Are you sure you want to delete this category?")){

            return;

        }

        //delete confiremation message

        //send data and get response

        const response = await axiosInstance.post(

            "/api/deleteCategory",
            deleteCategoryData,

        )

        //get the data from service response

        const data = response.data;

        //get the data from service response

        //validations

        try {

            if (data != null) {

                //if data have

                if (data.status == true) {

                    //check if the status is true

                    if (data.message == "1") {

                        //if successfully delete cat

                        onSuccess && onSuccess();

                        toast.success("Category delete successfully");

                        console.log("receive data from serverside: ", data);

                    } else {

                        //if not success

                        toast.warning(data.message);

                    }

                } else {

                    //if not true

                    toast.warning(data.message);

                }

            } else {

                //if data is not receive

                toast.warning(data.message);

            }

        } catch (error) {

            if (axios.isAxiosError(error) && error.response && error.response.data) {

                toast.warning(error.response.data.message || "Category deletion failed");

                console.log("error on send data to save cat" + error);

            } else {

                toast.error("Server error occured, Try again latter Or Contact Support");

                console.log("Network error: ", error);

            }

        }

        //validations

        //send data and get response

    }

    //for deleteCategories

    return { newCategoryAdd: AddNewCategories, categoryDelete: DeleteCategory }

}