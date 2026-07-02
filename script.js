function sendMessage() {
    let input = document.getElementById("userInput").value.toLowerCase();
    let chatbox = document.getElementById("chatbox");

    if (input.trim() === "") return;

    chatbox.innerHTML += `<p><strong>You:</strong> ${input}</p>`;

    let response = getBotResponse(input);

    chatbox.innerHTML += `<p><strong>Coach:</strong> ${response}</p>`;

    document.getElementById("userInput").value = "";
    chatbox.scrollTop = chatbox.scrollHeight;
}

function quickReply(topic) {
    let answers = {
        sql: "SQL is used to create, read, update, and delete data in a database. Example: SELECT * FROM Employee;",
        pk: "A Primary Key uniquely identifies each row in a table. Example: StudentID can be a primary key.",
        fk: "A Foreign Key connects one table to another table. Example: Enrollment.StudentID can reference Student.StudentID.",
        join: "A JOIN combines rows from two or more tables. INNER JOIN returns matching rows. LEFT JOIN returns all rows from the left table plus matching rows from the right table.",
        normal: "Normalization organizes data to reduce duplication and avoid update, insert, and delete problems.",
        quiz: "For ITM 304 quizzes, first identify the tables, then check PK/FK, write the SQL, run it in phpMyAdmin, and use the result to answer."
    };

    let chatbox = document.getElementById("chatbox");
    chatbox.innerHTML += `<p><strong>You:</strong> ${topic}</p>`;
    chatbox.innerHTML += `<p><strong>Coach:</strong> ${answers[topic]}</p>`;
    chatbox.scrollTop = chatbox.scrollHeight;
}

function getBotResponse(input) {
    if (input.includes("primary key") || input.includes("pk")) {
        return "A Primary Key is a column that uniquely identifies each record in a table.";
    }

    if (input.includes("foreign key") || input.includes("fk")) {
        return "A Foreign Key is a column that links one table to the Primary Key of another table.";
    }

    if (input.includes("inner join")) {
        return "INNER JOIN returns only the rows that match in both tables.";
    }

    if (input.includes("left join")) {
        return "LEFT JOIN returns all rows from the left table and matching rows from the right table.";
    }

    if (input.includes("right join")) {
        return "RIGHT JOIN returns all rows from the right table and matching rows from the left table.";
    }

    if (input.includes("group by")) {
        return "GROUP BY is used with functions like COUNT, SUM, AVG, MIN, and MAX to summarize data.";
    }

    if (input.includes("where")) {
        return "WHERE filters rows before grouping. Example: SELECT * FROM Student WHERE State = 'CA';";
    }

    if (input.includes("having")) {
        return "HAVING filters grouped results after GROUP BY. Example: GROUP BY State HAVING COUNT(*) > 5;";
    }

    if (input.includes("subquery")) {
        return "A subquery is a query inside another query. It can be used with IN, EXISTS, or comparison operators.";
    }

    if (input.includes("correlated")) {
        return "A correlated query is a subquery that refers to a column from the outer query.";
    }

    if (input.includes("normalization")) {
        return "Normalization separates data into related tables to reduce duplicate data and avoid modification problems.";
    }

    if (input.includes("erd")) {
        return "An ERD shows entities, attributes, primary keys, foreign keys, and relationships between tables.";
    }

    if (input.includes("select")) {
        return "SELECT is used to display data from a table. Example: SELECT FirstName, LastName FROM Student;";
    }

    if (input.includes("count")) {
        return "COUNT counts rows. Example: SELECT COUNT(*) FROM FP_Enrollment;";
    }

    if (input.includes("like")) {
        return "LIKE searches for patterns. Example: WHERE Term LIKE '%Fall%2020%';";
    }

    return "I can help with SQL basics, keys, joins, GROUP BY, subqueries, ERDs, normalization, and quiz strategies.";
}