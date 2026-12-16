const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "s3cret";


const auth = (req, res, next) => {

    try {

        const authHeader =
            req.headers.authorization;


        if (!authHeader) {

            return res.status(401).json({
                message: "Authentication token required"
            });

        }


        // Supports:
        // Authorization: token
        // Authorization: Bearer token

        let token = authHeader;


        if (
            authHeader.startsWith("Bearer ")
        ) {

            token =
                authHeader.split(" ")[1];

        }


        if (!token) {

            return res.status(401).json({
                message: "Invalid authentication token"
            });

        }


        const decoded =
            jwt.verify(
                token,
                JWT_SECRET
            );


        req.user = decoded;


        next();

    } catch (error) {

        console.error(
            "AUTH ERROR:",
            error.message
        );


        return res.status(401).json({
            message: "Invalid or expired token"
        });

    }

};


module.exports = auth;