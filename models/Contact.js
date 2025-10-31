const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        trim: true,
    },
    phone: {
        type: String,
        required: true,
        validate: {
            validator: function (v) {
                // Must be exactly 10 digits
                return /^[0-9]{10}$/.test(v);
            },
            message: (props) => `${props.value} is not a valid 10-digit phone number!`,
        },
    },
});

module.exports = mongoose.model("Contact", contactSchema);
