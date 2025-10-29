const {logEachUserBio, logEachName} = require('./debug');
const users = [
      { name: 'Alice', height: 22 },
      { name: 'Bob', height: 32 },
      { name: 'Charlie', height: 28 },
      { name: 'Diana', height: 40 },
    ];
    const names = ['Alice', 'Bob', 'Charlie', 'Diana'];
// const users = [
//       { name: 'Alice', bio: 'Alice is a software engineer' },
//       { name: 'Bob', bio: 'Bob is a teacher' },
//       { name: 'Charlie', bio: 'Charlie is a student' },
//       { name: 'Diana', bio: 'Diana is a doctor' },
//     ];
logEachName(names)