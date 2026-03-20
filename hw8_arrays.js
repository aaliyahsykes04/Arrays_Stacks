// hw8_arrays.js
// CIST 0265 — Week 8 Homework: Arrays

// ════════════════════════════════════════════
// EXERCISE 1 — Temperature Analysis  (15 pts)
// ════════════════════════════════════════════
// A week of recorded high temperatures (°F).
const weeklyTemps = [72, 68, 75, 80, 65, 90, 55];

// TODO 1a: Use reduce() to calculate the average temperature.
function averageTemp(temps) {
  const sum = temps.reduce((acc, temp) => acc + temp,0);
  return Math.round((sum / temps.length) *100) / 100;
}
//averageTemp uses reduce to accumulate the sum of temps and then find average and round it

// TODO 1b: Use filter() to return only days above 70°F.
function hotDays(temps, threshold = 70) {
    return temps.map(f => Math.round((f - 32) * 5/9 *10 ) / 10);
}
// filter only keeps temps greater than the threshold which is 70

// TODO 1c: Use map() to convert all temps from °F to °C.
// Formula: C = (F - 32) * 5/9  (round to 1 decimal place)
function toCelsius(temps) {
  return temps.map(f => Math.round((f - 32) * 5/9 * 10) /10);
}
//map applies the formula and rounds each results to 1 decimal with 

// ════════════════════════════════════════════
// EXERCISE 2 — Student Records  (20 pts)
// ════════════════════════════════════════════
const students = [
  { name: "Alice",   grade: 92, major: "CS" },
  { name: "Bob",     grade: 78, major: "Math" },
  { name: "Carol",   grade: 85, major: "CS" },
  { name: "Dave",    grade: 61, major: "English" },
  { name: "Eve",     grade: 95, major: "CS" },
];

// TODO 2a: Sort students alphabetically by name (locale-aware).
function sortByName(arr) {
  return [...arr].sort((a,b) => a.name.localCompare(b.name));
}
//sortByName spreds into a new array first so the orginal isn't mutated, then sorts with localeCompare

// TODO 2b: Return only CS students with grade >= 90, sorted
// by grade descending. Use chained filter() + sort().
function topCSStudents(arr) {
    return arr
    .filter(s => s.major === "CS" && s.grade >= 90)
    .sort((a,b) => b.grade - a.grade);
}
//chians filter directly into sort in one expression 


// TODO 2c: Build a grade report using reduce().
// Return: { highest: ..., lowest: ..., average: ... }
function gradeReport(arr) {
    const report = arr.reduce ((acc, student ) => {
        return {
            highest: Math.max(acc.highest, student.grade),
            lowest: Math.min(acc.lowest, student.grade),
            sum:    acc.sum + student.grade, 
        };
    }, { highest: - Infinity, lowest: Infinity, sum: 0 });

    return {
        highest: report.highest,
        lowest: report.lowest,
        average: Math.round((report.sum / arr.length) * 100 / 100,)
    };
}

//gradeReport - single reduce pass tracks highest, lowest, and a running sum, then computes average after 

// ════════════════════════════════════════════
// EXERCISE 3 — BONUS: Two-Pointer Problems  (15 pts)
// ════════════════════════════════════════════
// Two classic two-pointer techniques on flat arrays.
// moveZeroes([0,1,0,3,12]) → [1,3,12,0,0]  (in-place, stable)

// TODO 3a: moveZeroes(arr) — move all 0s to the end in-place.
// Non-zero order must be preserved. Do not use filter().
function moveZeroes(arr) {
  let slow = 0; // next slot for a non-zero value 

  //fast pointer scans every element
  for (let fast = 0 ; fast < arr.length; fast++) {
    if (arr[fast] !== 0) {
        arr[slow] = arr[fast];
        slow++;
    }
  }

  //Fill remaining position w/ 0 
  for (let i = slow; i < arr.length; i++) {
    arr[i] = 0 ;
  }

  return arr; 
}
//moveZeroes the slow pointer marks the next empty slot; fast scans forwards and copie non-zeros into slow's postiton, then fills the tall w/ zeros 


// TODO 3b: twoSum(arr, target) — return indices [i, j] where
// arr[i] + arr[j] === target. Array is sorted ascending.
// Return null if no pair exists. O(n) time, O(1) space.
function twoSum(arr, target) {
  let left = 0;
  let right = arr.length - 1; 

  while (left < right) {
    const sum = arr[left] + arr[right];
    if(sum === target) return [left,right];
    if (sum < target) left++;
    else              right--; 
  }

  return null;
}
//twoSum - left and right pointers move inward: if the sum is too small, advance left; if too large, retreat right


module.exports = { averageTemp, hotDays, toCelsius, sortByName, topCSStudents, gradeReport, moveZeroes, twoSum };