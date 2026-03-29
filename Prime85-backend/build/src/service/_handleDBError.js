"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const serviceError_1 = __importDefault(require("../core/serviceError"));
const handleDBError = (error) => {
    const { code = '', message } = error;
    if (code === 'P2002') {
        switch (true) {
            case message.includes('idx_comission_name_unique'):
                throw serviceError_1.default.validationFailed('A comission with this name already exists');
            case message.includes('idx_user_email_unique'):
                throw serviceError_1.default.validationFailed('A user with this email already exists');
            case message.includes('idx_user_phone_number_unique'):
                throw serviceError_1.default.validationFailed('A user with this phone number already exists');
            case message.includes('idx_client_email_unique'):
                throw serviceError_1.default.validationFailed('A client with this email already exists');
            case message.includes('idx_client_phone_number_unique'):
                throw serviceError_1.default.validationFailed('A client with this phone-number already exists');
            case message.includes('idx_client_vat_number_unique'):
                throw serviceError_1.default.validationFailed('A client with this vat-number already exists');
            default:
                throw serviceError_1.default.validationFailed('This item already exists');
        }
    }
    if (code === 'P2025') {
        switch (true) {
            case message.includes('idx_comission_name_unique'):
                throw serviceError_1.default.notFound('This commission does not exist');
            case message.includes('idx_user_email_unique'):
                throw serviceError_1.default.notFound('This user does not exist');
            case message.includes('idx_user_phone_number_unique'):
                throw serviceError_1.default.notFound('This user does not exist');
            case message.includes('idx_client_email_unique'):
                throw serviceError_1.default.notFound('This client does not exist');
            case message.includes('idx_client_phone_number_unique'):
                throw serviceError_1.default.notFound('This client does not exist');
            case message.includes('idx_client_vat_number_unique'):
                throw serviceError_1.default.notFound('This client does not exist');
            case message.includes('shoot'):
                throw serviceError_1.default.notFound('No shoot with this id exists');
            case message.includes('commission'):
                throw serviceError_1.default.notFound('No commission with this id exists');
            case message.includes('user'):
                throw serviceError_1.default.notFound('No user with this id exists');
            case message.includes('client'):
                throw serviceError_1.default.notFound('No client with this id exists');
        }
    }
    if (code === 'P2003') {
        switch (true) {
            case message.includes('client_id'):
                throw serviceError_1.default.conflict('This client does not exist or is still linked to commissions');
            case message.includes('user_id'):
                throw serviceError_1.default.conflict('This user does not exist or is still linked to shoots');
            case message.includes('commission_id'):
                throw serviceError_1.default.conflict('This commission does not exist or is still linked to shoots');
        }
    }
    throw error;
};
exports.default = handleDBError;
