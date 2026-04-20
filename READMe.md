### 1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?
                  Ans to the question NO-1:

getElementById selects a single element byo ID.

getElementsByClassName selects multiple element and return an HTMLCollection.

querySelector selects the first matching element using css selectors.

querySelectorAll selectes all matching elements and returns a NodeList.

### 2. How do you create and insert a new element into the DOM?
          Ans to the question NO-2:


To creat and insert an element into the DOM,first use document.creatElement() to creat the element,then set its content or attributes,and finally use methods like appendchild(), prepent or append() to insert it into the DOM.

                   Example:
A new element creat: const div = document.createElement("div");
A new element Insert: div.classList.add("card");
or
document.body.appendChild(div); 


### 3. What is Event Bubbling? And how does it work?
                  Ans to the question NO:3


Event Bubblicg is a mechinsm in the DOM where an event triggered on a 
child element propagates upward through its parent element. It can be 
controlled using event.stopPropagation().

### 4. What is Event Delegation in JavaScript? Why is it useful?
                  Ans to the question NO:4


Event Delegation is a technique in Javascript where a single enent
listener is attched to a parent element to handle events for its child
elements using event bubbling.

### 5. What is the difference between preventDefault() and stopPropagation() methods?
         Ans to the question NO:5

		
PareventDefault() stops the default behaviior of an element,while
stopPropagation() stops the event from bubbling up to parent elements.