function sendMessage() {
    let inputBox = document.getElementById("userInput");
    let originalInput = inputBox.value;
    let input = originalInput.toLowerCase();
    let chatbox = document.getElementById("chatbox");

    if (input.trim() === "") return;

    chatbox.innerHTML += `<p><strong>You:</strong> ${originalInput}</p>`;
    chatbox.innerHTML += `<p><strong>Coach:</strong> ${getBotResponse(input)}</p>`;

    inputBox.value = "";
    chatbox.scrollTop = chatbox.scrollHeight;
}

function quickReply(topic) {
    let answers = {
        sql: "SQL means Structured Query Language. It is used to create, read, update, and delete data in databases. Example: SELECT * FROM Employee;",
        pk: "A Primary Key uniquely identifies each row in a table. It cannot be NULL and should not repeat. Example: StudentID.",
        fk: "A Foreign Key connects one table to another table. Example: Enrollment.StudentID can reference Student.StudentID.",
        join: "A JOIN combines data from two or more tables. INNER JOIN shows matching rows. LEFT JOIN shows all rows from the left table plus matching rows from the right table.",
        normal: "Normalization organizes data into related tables to reduce duplicate data and avoid insert, update, and delete problems.",
        quiz: "ITM 304 quiz strategy: identify the tables, check PK/FK, write the SQL, run it in phpMyAdmin, and answer using the result."
    };

    let chatbox = document.getElementById("chatbox");
    chatbox.innerHTML += `<p><strong>You:</strong> ${topic}</p>`;
    chatbox.innerHTML += `<p><strong>Coach:</strong> ${answers[topic]}</p>`;
    chatbox.scrollTop = chatbox.scrollHeight;
}

function getBotResponse(input) {
    if (input.includes("name") || input.includes("who are you")) {
        return "Hi! I am Andrea's ITM 304 SQL Coach. I help review SQL, ERDs, keys, joins, normalization, subqueries, and quiz strategies.";
    }

    if (input.includes("primary key") || input.includes(" pk")) {
        return "A Primary Key uniquely identifies each record in a table. Example: StudentID can identify one student.";
    }

    if (input.includes("foreign key") || input.includes(" fk")) {
        return "A Foreign Key is a field that references a Primary Key in another table. It creates a relationship between tables.";
    }

    if (input.includes("inner join")) {
        return "INNER JOIN returns only matching rows from both tables. Example: SELECT * FROM Student INNER JOIN Enrollment ON Student.StudentID = Enrollment.StudentID;";
    }

    if (input.includes("left join")) {
        return "LEFT JOIN returns all rows from the left table and matching rows from the right table.";
    }

    if (input.includes("right join")) {
        return "RIGHT JOIN returns all rows from the right table and matching rows from the left table.";
    }

    if (input.includes("join")) {
        return "A JOIN combines data from related tables, usually by matching a Primary Key with a Foreign Key.";
    }

    if (input.includes("group by")) {
        return "GROUP BY groups rows and is often used with COUNT, SUM, AVG, MIN, or MAX. Example: SELECT State, COUNT(*) FROM Student GROUP BY State;";
    }

    if (input.includes("count")) {
        return "COUNT counts rows. Example: SELECT COUNT(*) FROM FP_Enrollment;";
    }

    if (input.includes("sum")) {
        return "SUM adds numeric values. Example: SELECT SUM(Price) FROM Sales;";
    }

    if (input.includes("avg") || input.includes("average")) {
        return "AVG returns the average value. Example: SELECT AVG(Price) FROM Sales;";
    }

    if (input.includes("min")) {
        return "MIN returns the smallest value in a column.";
    }

    if (input.includes("max")) {
        return "MAX returns the largest value in a column.";
    }

    if (input.includes("where")) {
        return "WHERE filters rows before grouping. Example: SELECT * FROM Student WHERE State = 'CA';";
    }

    if (input.includes("having")) {
        return "HAVING filters grouped results after GROUP BY. Example: SELECT State, COUNT(*) FROM Student GROUP BY State HAVING COUNT(*) > 5;";
    }

    if (input.includes("like")) {
        return "LIKE searches for patterns. Example: WHERE Term LIKE '%Fall%2020%'; The percent sign means any characters.";
    }

    if (input.includes("in ")) {
        return "IN checks if a value matches any value in a list. Example: WHERE State IN ('CA', 'NY', 'TX');";
    }

    if (input.includes("order by")) {
        return "ORDER BY sorts results. Example: SELECT * FROM Student ORDER BY LastName ASC;";
    }

    if (input.includes("subquery")) {
        return "A subquery is a query inside another query. It can be used with IN, EXISTS, or comparison operators.";
    }

    if (input.includes("exists")) {
        return "EXISTS checks whether a subquery returns at least one row. It is often used in subqueries and correlated queries.";
    }

    if (input.includes("correlated") || input.includes("correlational")) {
        return "A correlated query is a subquery that refers to a column from the outer query.";
    }

    if (input.includes("case")) {
        return "CASE creates conditional logic in SQL. Example: CASE WHEN Price > 100 THEN 'High' ELSE 'Low' END;";
    }

    if (input.includes("view")) {
        return "A view is a saved SQL query that works like a virtual table. Example: CREATE VIEW my_view AS SELECT * FROM Student;";
    }

    if (input.includes("erd")) {
        return "An ERD shows entities, attributes, Primary Keys, Foreign Keys, and relationships between tables.";
    }

    if (input.includes("one to many") || input.includes("1 to many")) {
        return "A one-to-many relationship means one record in a parent table can connect to many records in a child table.";
    }

    if (input.includes("normalization")) {
        return "Normalization separates data into related tables to reduce duplicated data and prevent insert, update, and delete problems.";
    }

    if (input.includes("duplicate") || input.includes("duplicated")) {
        return "Duplicate data means the same information is repeated in multiple places. Normalization helps reduce duplicate data.";
    }

    if (input.includes("insert")) {
        return "INSERT adds new records to a table. Example: INSERT INTO Student (StudentID, FirstName) VALUES (1, 'Andrea');";
    }

    if (input.includes("update")) {
        return "UPDATE changes existing records. Example: UPDATE Student SET State = 'CA' WHERE StudentID = 1;";
    }

    if (input.includes("delete")) {
        return "DELETE removes records from a table. Always use WHERE carefully. Example: DELETE FROM Student WHERE StudentID = 1;";
    }

    if (input.includes("create table")) {
        return "CREATE TABLE creates a new table. Tables should include columns, data types, and often a Primary Key.";
    }

    if (input.includes("alter table")) {
        return "ALTER TABLE changes an existing table, such as adding a column or adding a Foreign Key.";
    }

    if (input.includes("quiz") || input.includes("exam")) {
        return "Quiz tip: read if the question says choose one or choose all. Then identify tables, PK/FK, write SQL, run it, and use the result.";
    }

    return "I can help with SQL basics, Primary Keys, Foreign Keys, JOINs, GROUP BY, aggregate functions, subqueries, ERDs, normalization, views, and ITM 304 quiz strategies.";
}

document.getElementById("userInput").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});