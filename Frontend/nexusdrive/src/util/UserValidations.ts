export const validateCustomerName = (customer_name: string): string | null => {

    if (!customer_name) {

        return "Please enter your name";

    } else if (customer_name.trim().length < 3 || customer_name.trim().length > 45) {

        return "Youre name must be between 2 - 45 characters";

    } else {

        return null;

    }

};

export const validateCustomerFeedback = (customer_feedback: string): string | null => {

    if (!customer_feedback) {

        return ("Please enter the customer feedback");

    } else if (customer_feedback.trim().length < 6 || customer_feedback.trim().length > 150) {

        return ("Youre feedback must be between 6 - 150 characters");

    } else {

        return null;

    }

}
