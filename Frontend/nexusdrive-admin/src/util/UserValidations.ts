export const ValidEmailAddress = (email: string): string | null => {

    const regex = /^[a-zA-Z0-9_!#$%&’*+/=?`{|}~^.-]+@[a-zA-Z0-9.-]+$/;

    if (!email) {

        return ("Email address is empty !")

    } else if (email.trim().length < 3 || email.trim().length > 100) {

        return ("Email address must be between 3 - 100 characters only");

    } else if (!regex.test(email)) {

        return ("Invalid email address");

    } else {

        return null;

    }

}

export const validatePassword = (password: string): string | null => {

  if (!password) {

    return "Password is empty!";

  } else if (password.length < 4) {

    return "Password is too short!";

  } else {

    return null;

  }

};

export const validateVerificationCode = (verificationCode: string): string | null => {

    if (!verificationCode) {

        return ("Please enter the verification code before verify");

    } else if (verificationCode.trim().length !== 6) {

        return ("Verification code must be exactly 6 digits");

    } else {

        return null;

    }

}
