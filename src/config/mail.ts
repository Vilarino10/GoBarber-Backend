interface IMailConfig {
  driver: 'ethereal' | 'ses';

  defaults: {
    from: {
      email: string;
      name: string;
    };
  };
}

export default {
  driver: process.env.MAIL_DRIVER || 'ethereal',

  defaults: {
    from: {
      email: 'marcosvilarino2005@gmail.com',
      name: 'Marcos Vilarino',
    },
  },
} as IMailConfig;
