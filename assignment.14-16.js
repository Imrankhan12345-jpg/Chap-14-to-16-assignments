// Q1: Declare an empty array using JS literal notation to store student names in future.
var studentNames = []

studentNames[0] = prompt("Enter Name for Student 1:")
studentNames[1] = prompt("Enter Name for Student 2:")
studentNames[2] = prompt("Enter Name for Student 3:")

document.write("<h3>Student List:</h3>")
document.write(studentNames)

// Q2: Declare and initialize a strings array.
var name1 = prompt("Enter Name 1:")
var name2 = prompt("Enter Name 2:")
var name3 = prompt("Enter Name 3:")

var studentNames = [name1, name2, name3]

document.write("<h3>Student Names:</h3>")
document.write(studentNames)

// Q3: Declare and initialize a numbers array.
var studentScores = [450, 390, 482, 320]

document.write("<h3>Numbers Array:</h3>")
document.write(studentScores)

// Q4: Declare and initialize a boolean array.
var attendanceStatus = [true, false, true, true]

document.write("<h3>Boolean Array:</h3>")
document.write(attendanceStatus)

// Q5: Declare and initialize a mixed array.
var arry = ['"1,true,human"']
document.write(`<p style="font-style:italic; font-weight:600; font-size:1.7rem; text-shadow: 1px 2px 2px;">This is hetrogenous type of array :</p>
    <p style="font-style:italic; font-weight:600; font-size:1.7rem; color:red; text-decoration:underline;">${arry}</p>`)

// Q6: Declare and Initialize an array and store available
// education qualifications in Pakistan (e.g. SSC, HSC, BCS,
// BS, BCOM, MS, M. Phil., PhD). Show the listed
// qualifications in your browser like.

var arr = [ "1)SSC","2)HSC","3)BCS","4)BS","5)BCOM","6)MS","7)M.Phil.","8)PhD"]

document.write(`<div style="border=:2px solid; max-width:500px;"><p style="font-style:italic; font-weight:600; font-size:1.7rem; text-shadow: 1px 2px 2px; ">Qualifications:<br><br>${arr[0]}
    <br>${arr[1]}<br>${arr[2]}<br>${arr[3]}<br>${arr[4]}<br>${arr[5]}<br>${arr[6]}<br>${arr[7]}</p></div>`)

// Q8: Write a program to store 3 student names in an array.Take
// another array to store score of these three students.
// Assume that total marks are 500 for each student, display
// the scores & percentages of students like.

// Arrays to store the data for 3 students
var studentNames = []
var studentScores = []
var totalPossibleMarks = 500

// Loop to get data for exactly 3 students
for (var i = 0; i < 3; i++) {
    var name = prompt(`Enter Name for Student ${i + 1}:`)
    
    // Validation for name
    if (name === "" || name === null) {
        alert("Please enter a valid name.")
        i--; 
    } 
    else {
        var score = +prompt(`Enter total obtained score for ${name} (Out of 500):`)

        // Validation for score
        if (isNaN(score) || score < 0 || score > 500) {
            alert(`Please enter a valid score between 0 and 500.`)
            i--; 
        } 
        else {
            // Push data into arrays if everything is correct
            studentNames.push(name)
            studentScores.push(score)
        }
    }
}

// Displaying the Marksheet
document.write(`<div style="border:2px solid gray; border-radius:20px; max-width:600px; padding: 20px; font-family: sans-serif;">`)
document.write(`<h1 style="font-weight:900; font-size:2.5rem; font-style:italic; text-shadow:1px 3px 3px; text-align:center;">MARKSHEET</h1>`)

document.write("<table style='width:100%; text-align:left; font-size:1.7rem; font-style:italic; font-weight:600; text-shadow: 1px 2px 2px gray;'>")
document.write("<tr style='border-bottom: 2px solid black;'><th>Name</th><th>Score</th><th>Percentage</th></tr>")

for (var j = 0; j < studentNames.length; j++) {
    // Simple percentage calculation without .toFixed()
    var percentage = (studentScores[j] / totalPossibleMarks) * 100
    
    document.write(`<tr>
        <td style="padding: 10px;">${studentNames[j]}</td>
        <td style="padding: 10px;">${studentScores[j]}</td>
        <td style="padding: 10px;">${percentage}%</td>
    </tr>`)
}

document.write("</table>")
document.write(`</div>`)

// Q9: Question no:9
// 1. Initialize the array with user input
var color1 = prompt("Enter the first color to start your list:")
var color2 = prompt("Enter the second color to start your list:")
var color3 = prompt("Enter the third color to start your list:")

var colors = [color1, color2, color3]
document.write("<b>Initial Array:</b> " + colors + "<br><hr>")

// a. Add to beginning
var colorStart = prompt("What color do you want to add to the BEGINNING?")
colors.unshift(colorStart)
document.write("<b>Added to start:</b> " + colors + "<br>")

// b. Add to end
var colorEnd = prompt("What color do you want to add to the END?")
colors.push(colorEnd)
document.write("<b>Added to end:</b> " + colors + "<br>")

// c. Add two more to beginning
var extra1 = prompt("Enter another color for the start:")
var extra2 = prompt("And one more for the start:")
colors.unshift(extra1, extra2)
document.write("<b>Added two more:</b> " + colors + "<br>")

// d. Delete first
colors.shift()
document.write("<b>Deleted first:</b> " + colors + "<br>")

// e. Delete last
colors.pop()
document.write("<b>Deleted last:</b> " + colors + "<br>")

// f. Add color at a specific index
var indexToAdd = prompt("At which index (number) do you want to add a color?")
var newColorName = prompt("Enter the color name to add at that index:")
// splice(index, items_to_delete, new_item)
colors.splice(indexToAdd, 0, newColorName) 
document.write("<b>Added at index " + indexToAdd + ":</b> " + colors + "<br>")

// g. Delete color(s) from a specific index
var indexToDelete = prompt("At which index do you want to delete color(s)?")
var deleteCount = prompt("How many colors do you want to delete?")
// splice(index, number_of_items_to_remove)
colors.splice(indexToDelete, deleteCount)
document.write("<b>Deleted " + deleteCount + " item(s) starting from index " + indexToDelete + ":</b> " + colors + "<br>")

// Q10: Write a program to store student scores in an array &
// sort the array in ascending order using Array’s sort
// method.
var studentScore = []

// Q10: Write a program to store 3 student names in an array.Take
// another array to store score of these three students.
// Assume that total marks are 500 for each student, display
// the scores & percentages of students like.

// 1. Initialize arrays
var names = []
var scores = []
var totalMarks = 500

// 2. Get Student 1 Data
var n1 = prompt("Enter First Student Name:")
var s1 = prompt("Enter Score for " + n1 + ":")
if (Number(s1) > 500 || Number(s1) < 0 || s1 === "") {
    alert("Invalid Input! Please enter marks between 0 and 500.")
} else {
    names.push(n1)
    scores.push(Number(s1))
}


// 3. Get Student 2 Data
var n2 = prompt("Enter Second Student Name:")
var s2 = prompt("Enter Score for " + n2 + ":")
// Check if marks are greater than 500 OR less than 0 OR empty
if (Number(s2) > 500 || Number(s2) < 0 || s2 === "") {
    alert("Invalid Input! Please enter marks between 0 and 500.")
} else {
    names.push(n2)
    scores.push(Number(s2))
}

// 4. Get Student 3 Data
var n3 = prompt("Enter Third Student Name:")
var s3 = prompt("Enter Score for " + n3 + ":")
if (Number(s3) > 500 || Number(s3) < 0 || s3 === "") {
    alert("Invalid Input! Please enter marks between 0 and 500.")
} else {
    names.push(n3)
    scores.push(Number(s3))
}

// 5. Calculate Percentages and Display Results
var perc1 = (scores[0] / totalMarks) * 100
var perc2 = (scores[1] / totalMarks) * 100
var perc3 = (scores[2] / totalMarks) * 100

document.write("<p style='font-weight:600; font-style:italic; font-size:1.6rem; text-shadow:1px 1px 1px gray;'>Score of " + names[0] + " is " + scores[0] + ". Percentage: " + perc1 + "%<br></p>")
document.write("<p style='font-weight:600; font-style:italic; font-size:1.6rem; text-shadow:1px 1px 1px gray;'>Score of " + names[1] + " is " + scores[1] + ". Percentage: " + perc2 + "%<br></p>")
document.write("<p style='font-weight:600; font-style:italic; font-size:1.6rem; text-shadow:1px 1px 1px gray;'>Score of " + names[2] + " is " + scores[2] + ". Percentage: " + perc3 + "%<br></p>")