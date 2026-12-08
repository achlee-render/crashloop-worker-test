console.log("worker starting");
setTimeout(() => {
  console.error("simulated crash: exiting with status 1");
  process.exit(1);
}, 4000);
