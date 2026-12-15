let count = 2
function insert_Row() {
    //Write your code here
	++count;
	const table = document.getElementById('sampleTable')
	const row = `<tr><td>Row${count} cell1</td> 
		<td>Row${count} cell2</td></tr>`

	table.innerHTML += row
}
