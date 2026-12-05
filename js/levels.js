// Level data: change story text, object positions, timer and room palette here.
window.LEVELS = [
 {name:'THE CONSERVATORY',time:0,hint:'Find all four memories to unlock the next area.',
  memories:[
   {title:'Pressed Flower',text:'A violet pressed between two pages. Someone wanted the spring to last forever.',x:205,y:205},
   {title:'Cracked Teacup',text:'Two cups were always set out. One was never used again.',x:740,y:220},
   {title:'Window Sketch',text:'A pencil drawing marks the view before the old tree was cut down.',x:300,y:455},
   {title:'Small Music Box',text:'A familiar melody, wound carefully every evening at six.',x:690,y:455}
  ],palette:{top:'#29483b',bottom:'#142b2a',object:'#a7e4c7'}},
 {name:'THE FLOODED ARCHIVE',time:75,hint:'Find all four memories before the archive shifts again.',
  memories:[
   {title:'Waterlogged Letter',text:'The ink has blurred, but one sentence survives: “I will come back for you.”',x:185,y:205},
   {title:'Brass Compass',text:'Its needle points toward the sealed eastern door, not north.',x:770,y:205},
   {title:'Broken Projector',text:'A final frame shows two silhouettes standing in the rain.',x:300,y:465},
   {title:'Archive Key',text:'A label reads: “For the room beneath the observatory.”',x:675,y:465}
  ],palette:{top:'#25434a',bottom:'#142630',object:'#b7d9d7'}}
];
