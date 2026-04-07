
try {
    let num = 10;
    let result = num / 0;

    console.log(result);

    // Manually throwing an error
    throw new Error("Something went wrong!");

} catch (error) {

    console.log("Error caught:");
    console.log(error.message);
}