import ServiceError from '../core/serviceError';

const handleDBError = (error: any) => {
  const { code = '', message } = error;

  if (code === 'P2002') {
    switch (true) {
      case message.includes('idx_comission_name_unique'):
        throw ServiceError.validationFailed(
          'A comission with this name already exists',
        );
      case message.includes('idx_user_email_unique'):
        throw ServiceError.validationFailed(
          'A user with this email already exists',
        );
      case message.includes('idx_user_phone_number_unique'):
        throw ServiceError.validationFailed(
          'A user with this phone number already exists',
        );
      case message.includes('idx_client_email_unique'):
        throw ServiceError.validationFailed(
          'A client with this email already exists',
        );
      case message.includes('idx_client_phone_number_unique'):
        throw ServiceError.validationFailed(
          'A client with this phone-number already exists',
        );
      case message.includes('idx_client_vat_number_unique'):
        throw ServiceError.validationFailed(
          'A client with this vat-number already exists',
        );
      default:
        throw ServiceError.validationFailed('This item already exists');
    }
  }

  if (code === 'P2025') {
    switch (true) {
      case message.includes('idx_comission_name_unique'):
        throw ServiceError.notFound('This commission does not exist');
      case message.includes('idx_user_email_unique'):
        throw ServiceError.notFound('This user does not exist');
      case message.includes('idx_user_phone_number_unique'):
        throw ServiceError.notFound('This user does not exist');
      case message.includes('idx_client_email_unique'):
        throw ServiceError.notFound('This client does not exist');
      case message.includes('idx_client_phone_number_unique'):
        throw ServiceError.notFound('This client does not exist');
      case message.includes('idx_client_vat_number_unique'):
        throw ServiceError.notFound('This client does not exist');
      case message.includes('shoot'):
        throw ServiceError.notFound('No shoot with this id exists');
      case message.includes('commission'):
        throw ServiceError.notFound('No commission with this id exists');
      case message.includes('user'):
        throw ServiceError.notFound('No user with this id exists');
      case message.includes('client'):
        throw ServiceError.notFound('No client with this id exists');
    }
  }

  if (code === 'P2003') {
    switch (true) {
      case message.includes('client_id'):
        throw ServiceError.conflict(
          'This client does not exist or is still linked to commissions',
        );
      case message.includes('user_id'):
        throw ServiceError.conflict(
          'This user does not exist or is still linked to shoots',
        );
      case message.includes('commission_id'):
        throw ServiceError.conflict(
          'This commission does not exist or is still linked to shoots',
        );
    }
  }

  // Rethrow error because we don't know what happened
  throw error;
};

export default handleDBError;
