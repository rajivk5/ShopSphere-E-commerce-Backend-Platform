
const BASE_URL = process.env.MESSAGE_CENTRAL_BASE_URL?.replace(/\/+$/, "");

const REQUEST_TIMEOUT = 15000;

// Get MessageCentral authentication token
const getAuthToken = () => {
    const authToken = process.env.MESSAGE_CENTRAL_AUTH_TOKEN;

    if (!authToken) {
        throw new Error("MessageCentral auth token is not configured");
    }

    return authToken;
};

// Reusable API response parser
const parseResponse = async (response) => {
    const responseText = await response.text();

    let result;

    try {
        result = JSON.parse(responseText);
    } catch {
        throw new Error(
            `MessageCentral returned an unexpected response. HTTP ${response.status}`
        );
    }

    if (!response.ok) {
        throw new Error(
            result.message || `MessageCentral HTTP error: ${response.status}`
        );
    }

    return result;
};

// Send OTP
const sendOTP = async (mobileNumber) => {
    if (!BASE_URL) {
        throw new Error("MessageCentral base URL is not configured");
    }

    if (!/^[6-9]\d{9}$/.test(mobileNumber)) {
        throw new Error("Invalid Indian mobile number");
    }

    const params = new URLSearchParams({
        countryCode: "91",
        flowType: "SMS",
        mobileNumber,
        otpLength: "6"
    });

    const response = await fetch(
        `${BASE_URL}/verification/v3/send?${params.toString()}`,
        {
            method: "POST",
            headers: {
                authToken: getAuthToken(),
                accept: "application/json"
            },
            signal: AbortSignal.timeout(REQUEST_TIMEOUT)
        }
    );

    const result = await parseResponse(response);

    if (Number(result.responseCode) !== 200) {
        throw new Error(result.message || "Unable to send OTP");
    }

    if (!result.data?.verificationId) {
        throw new Error("MessageCentral did not return a verification ID");
    }

    return {
        verificationId: result.data.verificationId,
        mobileNumber: result.data.mobileNumber,
        timeout: result.data.timeout
    };
};

// Verify OTP
const verifyOTP = async (verificationId, code) => {
    if (!BASE_URL) {
        throw new Error("MessageCentral base URL is not configured");
    }

    if (!verificationId) {
        throw new Error("Verification ID is required");
    }

    if (!/^\d{6}$/.test(code)) {
        throw new Error("OTP must be exactly 6 digits");
    }

    const params = new URLSearchParams({
        verificationId: String(verificationId),
        code
    });

    const response = await fetch(
        `${BASE_URL}/verification/v3/validateOtp?${params.toString()}`,
        {
            method: "GET",
            headers: {
                authToken: getAuthToken(),
                accept: "application/json"
            },
            signal: AbortSignal.timeout(REQUEST_TIMEOUT)
        }
    );

    const result = await parseResponse(response);

    const verified =
        Number(result.responseCode) === 200 &&
        result.data?.verificationStatus === "VERIFICATION_COMPLETED";

    if (!verified) {
        return {
            verified: false,
            message: result.message || "OTP verification failed"
        };
    }

    return {
        verified: true,
        verificationId: result.data.verificationId,
        mobileNumber: result.data.mobileNumber,
        message: "OTP verified successfully"
    };
};

module.exports = {
    sendOTP,
    verifyOTP
};
