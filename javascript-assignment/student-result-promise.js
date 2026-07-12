const checkResult = (marks) => {
    return new Promise((resolve, reject) => {
        if (marks >= 35) {
            resolve("Student Passed");
        } else {
            reject("Student Failed");
        }
    });
};

checkResult(40)
    .then((message) => {
        console.log(message);
    })
    .catch((error) => {
        console.log(error);
    });