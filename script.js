function changeToHappy(){
            document.getElementById("message").innerHTML="I'm so happy!";
            document.body.style.backgroundColor="yellow"
        }

        function changeToExcited(){
            document.getElementById("message").innerHTML="I'm so Excited";
            document.body.style.backgroundColor="orange"
        }

        function changeToCool(){
            document.getElementById("message").innerHTML="I'm so Cool";
            document.body.style.backgroundColor="lightgreen"
        }

        alert("Hello,my name is Theresah")

          // This is my first time soving solving someone's problem
        console.log("Starting my program......");
        console.log("I can count");
        console.log("I am brilliant");
        console.log("Program finished");

        // Let's also show an alert
       alert("Welcome to my page. Basic maths functions included!");
        
       function add(){
            let a = parseFloat(document.getElementById("num1").value);
            let b = parseFloat(document.getElementById("num2").value);
            return a + b;
        }

    
        function showResult(value){
            document.getElementById("result").innerHTML = "Result: " + value;
        }
        


        function subtract(){
            let a =parseFloat(document.getElementById("num1").value);
            let b =parseFloat(document.getElementById("num2").value);
            return a-b;
        }

        function multiply(){
            let a =parseFloat(document.getElementById("num1").value);
            let b =parseFloat(document.getElementById("num2").value);
            return a*b;
        }

        function divide(){
            let a =parseFloat(document.getElementById("num1").value);
            let b =parseFloat(document.getElementById("num2").value);
            return a/b;
        }

        function power(){
            let a =parseFloat(document.getElementById("num1").value);
            let b =parseFloat(document.getElementById("num2").value);
            return Math.pow(a,b);
        }

        function average(){
            let a =parseFloat(document.getElementById("num1").value);
            let b =parseFloat(document.getElementById("num2").value);
            return (a+b)/2;
        }

        function bigger(){
            let a =parseFloat(document.getElementById("num1").value);
            let b =parseFloat(document.getElementById("num2").value);
            return Math.max(a,b);
        } 

        function smaller(){
            let a =parseFloat(document.getElementById("num1").value);
            let b =parseFloat(document.getElementById("num2").value);
            return Math.min(a, b);
        } 

        function difference(){
            let a =parseFloat(document.getElementById("num1").value);
            let b =parseFloat(document.getElementById("num2").value);
            return Math.abs(a-b);
        }
        
        function percentage(){
            let a =parseFloat(document.getElementById("num1").value);
            let b =parseFloat(document.getElementById("num2").value);
            return(a/b*100).toFixed(2)+"🚫";
        } 