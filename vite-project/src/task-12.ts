// Є функція sendDoneStatus:

// function sendDoneStatus(callback) {
//   callback("done");
// }
// Завдання:
// Типізуйте параметр callback, щоб це була функція, яка приймає рядок і повертав void.

type CallbackFn = (status: string) => void;


function sendDoneStatus(callback: CallbackFn) {
    callback("done");
}

sendDoneStatus((message) => {
  console.log(message); // "done"
});