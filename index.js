var questions = []
var pre = "0"
var question1 = "What is the name of the Mother of Jesus ?"
var question2 = "What is the name of Jesus's first disciple ?"
var question3 = "How many books were written in the old testament ?"
var question4 = "What is the name of the disciple Jesus loved ?"
var question5 = "Who betrayed Jesus ?"
var question6 = "What was Esther's maiden name ?"
var question7 = "Who was Nathan in the bible ?"
var question8 = "What was the name of Samson's father ?"
var question9 = "What was the name of Samuel's Mother ?"
var question10 = "What is the greatest commandment ?"
var level = 0
var started = false;
var currentLevel = level
var userAnswer = []
var gameAnswer = ["d", "c", "a", "a", "b", "b", "b", "a", "a", "b"]
var score = 0

questions.push(pre, question1, question2, question3, question4, question5, question6, question7, question8, question9, question10);



$(".question-wrapper").hide();
$(".btn").click(function() {

    var selectedAnswer = $(this).attr("id");

    userAnswer.push(selectedAnswer);
    checkAnswer(selectedAnswer);
})

$("#finish").click(function() {
    calculateScore();
});

function calculateScore(){
    $("#header-text").hide();
    $("#instruction").hide();
    $(".options").hide();
    $("#question-h1").text("Your Score");
    $("#question").text(score + "/10");
    $("#question").addClass("score")
}

function checkAnswer(clickedButton) {
    if (userAnswer[userAnswer.length -1] === gameAnswer[userAnswer.length -1]) {
        score++
        
        $("#" + clickedButton).addClass("correct")
        $("#next").click(function (){
            $("#" + clickedButton).removeClass("correct")
            $("#" + clickedButton).removeClass("wrong")
        })
        $("#back").click(function (){
            $("#" + clickedButton).removeClass("correct")
            $("#" + clickedButton).removeClass("wrong")
        })
    }
    else {
        $("#" + clickedButton).addClass("wrong")
        $("#next").click(function (){
            $("#" + clickedButton).removeClass("correct")
            $("#" + clickedButton).removeClass("wrong")
        })
        $("#back").click(function (){
            $("#" + clickedButton).removeClass("correct")
            $("#" + clickedButton).removeClass("wrong")
        })
    }

    
}
function navigate () {
    $("#back").click(function () {
        level--
        questionGenerator2();
    })

    $("#next").click(questionGenerator);
}
$("#navigate").hide()

function questionGenerator () {
    level++
    $("#question-h1").text("Question " + level)
    $("#question").text(questions[level]);
    $("#start").text("Next")

    callOptions(level);
    if (level === 1) {
        $("#back").hide();
    }
    else {
        $("#back").show();
    }

    if (level === 10) {
        $("#finish").show();
        $("#next").hide();

    }
    else {
        $("#finish").hide();
    }
    if (level < 10) {
        $("#next").show();

    }
}
function questionGenerator2 (currentLevel) {
    currentLevel--
    $("#question-h1").text("Question " + level)
    $("#question").text(questions[level]);
    $("#start").text("Next")

    callOptions(level);
    if (level === 1) {
        $("#back").hide();
        $("#next").show();
    }
    else {
        $("#back").show();
    }
    if (level < 10) {
        $("#next").show();
        $("#finish").hide();

    }
}

$("#start").on("click", function(){
    
    if (started === false) {
        questionGenerator () 
        started = true;
        $("#start").hide();
        $("#navigate").show()
        $(".question-wrapper").show();
        $("#quiz-header").hide();
        $("#quiz-text").text("You can only select an option once for each question")
        navigate ()
    }
    else {
        $("#start").off("click")
        
    }
});


function callOptions (level) {
   var level1 = {
    a: "Martha",
    b: "Ariel",
    c: "Bernice",
    d: "Mary"

   };

   var level2 = {
    a: "Matthew",
    b: "John",
    c: "Andrew",
    d: "Simon"

   };

   var level3 = {
    a: "39",
    b: "66",
    c: "12",
    d: "75"

   };

   var level4 = {
    a: "John",
    b: "james",
    c: "Peter",
    d: "Judas"

   };


   var level5 = {
    a: "Peter",
    b: "Judas",
    c: "Barnabas",
    d: "Mary"

   };

   var level6 = {
    a: "Esther",
    b: "Hadassah",
    c: "Hasahel",
    d: "Hamassah"

   };

   var level7 = {
    a: "A king",
    b: "A prophet",
    c: "A slave",
    d: "A priest"

   };

   var level8 = {
    a: "Manoah",
    b: "Manasseh",
    c: "Manaa",
    d: "Micah"

   };

   var level9 = {
    a: "Hannah",
    b: "Mary",
    c: "Bernice",
    d: "Ruth"

   };

   var level10 = {
    a: "Peace",
    b: "Love",
    c: "Pray",
    d: "Fast"

   };
   
 if (level === 1){
    $("#a").text(level1.a);
    $("#b").text(level1.b);
    $("#c").text(level1.c);
    $("#d").text(level1.d);
 }
    
 if (level === 2){
    $("#a").text(level2.a);
    $("#b").text(level2.b);
    $("#c").text(level2.c);
    $("#d").text(level2.d);
 }

 if (level === 3){
    $("#a").text(level3.a);
    $("#b").text(level3.b);
    $("#c").text(level3.c);
    $("#d").text(level3.d);
 }

 if (level === 4){
    $("#a").text(level4.a);
    $("#b").text(level4.b);
    $("#c").text(level4.c);
    $("#d").text(level4.d);
 }

 if (level === 5){
    $("#a").text(level5.a);
    $("#b").text(level5.b);
    $("#c").text(level5.c);
    $("#d").text(level5.d);
 }

 if (level === 6){
    $("#a").text(level6.a);
    $("#b").text(level6.b);
    $("#c").text(level6.c);
    $("#d").text(level6.d);
 }

 if (level === 7){
    $("#a").text(level7.a);
    $("#b").text(level7.b);
    $("#c").text(level7.c);
    $("#d").text(level7.d);
 }

 if (level === 8){
    $("#a").text(level8.a);
    $("#b").text(level8.b);
    $("#c").text(level8.c);
    $("#d").text(level8.d);
 }

 if (level === 9){
    $("#a").text(level9.a);
    $("#b").text(level9.b);
    $("#c").text(level9.c);
    $("#d").text(level9.d);
 }

 if (level === 10){
    $("#a").text(level10.a);
    $("#b").text(level10.b);
    $("#c").text(level10.c);
    $("#d").text(level10.d);
 }
}

