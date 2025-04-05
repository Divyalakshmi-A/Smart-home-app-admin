const regex = {
  'emailId':{
    'pattern':/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    'message':'Please enter valid email id'
  },
  'password':{
    'pattern':/^\S{8,16}$/,
    'message':'Please enter valid password'
  }
};
  
export default regex;