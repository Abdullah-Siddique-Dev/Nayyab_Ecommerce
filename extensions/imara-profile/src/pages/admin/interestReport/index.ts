import { setContextValue } from '@evershop/evershop/graphql/services';

export default (request: any) => {
  setContextValue(request, 'pageInfo', {
    title: 'Customer interests',
    description: 'What customers like and save'
  });
};
