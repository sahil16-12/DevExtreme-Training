////1. Create and configure a widget
//$(document).ready(function () {
//    $("#btn").dxButton({
//        text: "Submit",
//        icon: "check",
//        type: "success"
//    })
//})

// // 2. Get a Widget Instance

$(function () {


  $("#btn").dxButton({
    type: "success",
    text: "Submit",
  });

  var buttonInstance = $("#btn").dxButton("instance");

  console.log(buttonInstance);

  // 3. Get and Set Options

  var textValue = buttonInstance.option("text");
  console.log(textValue);
  buttonInstance.option("text", "updated name");

  //set multiple options
  buttonInstance.option({
    text: "Custom Name",
    type: "default"
  })

  // 4. Call Methods

  buttonInstance.focus();

  // 5. Handle Events
  buttonInstance.option({
    onClick: function (e) {
      e.event.stopImmediatePropagation();
      console.log("hi")
    }
  })

  $("#btn").on("click", function () {
    console.log("Handler 1");
  });

  $("#btn").on("click", function () {
    console.log("Handler 2");
  });


  //6. Destroy a widget
  // buttonInstance.dispose() //OR $("#btn").dxButton("dispose")
});


