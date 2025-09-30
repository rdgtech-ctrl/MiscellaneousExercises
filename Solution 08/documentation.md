animation : name duration timing-function delay interation-count direction fill-mode play-state;
1.name
animation:bounce;
2.duration: how long the animation takes to comple one cycle
animation:bouce 2s;
3.timing-function(optional):Controls the speed curve of the animation
if value is linear : same speed throughout
if value is ease: starts slow, fast in the middle, ends slow
if value is ease-in: starts slow
if value is ease-out:Ends slow
if value is ease-in-out:starts&ends slow
if value is steps(n): jumps in n steps
4.delay(optional):Waits before the animation starts
animation:bounce 2s ease-in 1s;
5.iteration-count(optional)
1(default)
infinite
3,5, times ,etc....
animation:bounce 2s linear 0s infinte;
6.direction(optional)
How the animation behaves on repeats:
normal restart from beginning(default)
reverse:play backwards
alternatet:play forward first, then backward
alternate-reverse:start backward, then forward
animation:bouce 2s linear 0s infinite alternate;
7.fill-mode(optional)
Defines the styles applied before or after the animation
8.play-state(optional)
controls whether the animation is running or paused
running(default)
pausedd
animation-play-state:paused;

.box{
    animation: bouce 2s ease-in-out 0.5s infinite alternate forwards;
}