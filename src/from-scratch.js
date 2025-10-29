// Create callback functions for Higher-Order Functions:
const logEachValue = (array) => { 
  array.forEach((value, index) => {
    console.log(`Value: ${value}, index: ${index}.`);
  });
};

const makePeopleHappy = (arrayObj) => {
  arrayObj.forEach((value) => {
    value['isHappy'] = true;
  });
};

const getEvenNumbers = (array) => { 
  return array.filter(num => num % 2 === 0);
};

const doubleEveryNumber = (array) => { 
  return array.map(num => num * 2);
};

const convertToBooleans = (array) => { 
  return array.map(bool => Boolean(bool));
};

// Create your own Higher Order Functions:
const myForEach = (array, callback) => { 
  for(let i = 0; i < array.length; i++){
    const value = array[i];
    callback(value);
  }
};

const myMap = (array, transform) => { 
  const newArr = [];
  for(let i = 0; i < array.length; i++){
    const value = array[i];
    newArr.push(transform(value));
  }
  return newArr;
};

const myFilter = (array, test) => { 
  const newArr = [];
  for(let i = 0; i < array.length; i++){
    const value = array[i];
    if(test(value)){
      newArr.push(value);
    }
  }
  return newArr;
};

const myFind = (array, test) => { 
  for(let i = 0; i < array.length; i++){
    const value = array[i];
    if(test(value)){
      return value;
    }
  }
};

// Use Array.sort() and provide the correct callback sorting function:
module.exports = {
  logEachValue,
  makePeopleHappy,
  getEvenNumbers,
  doubleEveryNumber,
  convertToBooleans,
  myForEach,
  myMap,
  myFind,
  myFilter,
};
