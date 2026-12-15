import{i as n,V as l,h as t}from"./three.module-Cc_PuLo9.js";const c=`
  attribute vec3 detail;
  uniform vec3 pads[5];
  uniform vec3 palm;
  varying vec3 vNormal;
  varying vec3 vDetail;
  varying float vBounce;

  float occlusion(vec3 toPad, float radiusSquared) {
    float d2 = dot(toPad, toPad) + 0.0001;
    float facing = max(dot(normal, toPad) * inversesqrt(d2), 0.0);
    return facing * radiusSquared / (d2 + radiusSquared);
  }

  void main() {
    float shadow = occlusion(palm - position, 0.12);
    for (int i = 0; i < 5; ++i) shadow += occlusion(pads[i] - position, 0.014);
    vNormal = normalMatrix * normal;
    vDetail = vec3(detail.x / (1.0 + shadow * 0.85), detail.yz);
    float d = min(distance(position, pads[0]), distance(position, pads[1]));
    vBounce = 1.0 - smoothstep(0.1, 0.47, d);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,s=`
  uniform vec3 stone;
  uniform vec3 coral;
  uniform float contact;
  varying vec3 vNormal;
  varying vec3 vDetail;
  varying float vBounce;

  void main() {
    vec3 n = normalize(vNormal);
    vec3 key = normalize(vec3(-0.58, 0.76, 0.48));
    vec3 fill = normalize(vec3(0.85, -0.35, 0.4));
    float wrapped = max(0.0, (dot(n, key) + 0.32) / 1.32);
    float rim = pow(1.0 - clamp(n.z, 0.0, 1.0), 3.0);
    float sheen = max(dot(n, normalize(key + vec3(0.0, 0.0, 1.0))), 0.0);
    float nail = smoothstep(0.39, 0.66, vDetail.y);
    float heat = contact * smoothstep(0.0, 1.0, vDetail.z);
    vec3 albedo = mix(stone, coral, heat);
    vec3 diffuse = albedo * (0.23 + 0.78 * wrapped +
      vec3(0.18, 0.2, 0.24) * max(dot(n, fill), 0.0));
    vec3 light = vec3(1.0, 0.94, 0.85) * (0.125 * pow(sheen, 16.0) +
      nail * (0.054 + 0.18 * pow(sheen, 44.0)));
    light += vec3(0.24, 0.224, 0.21) * rim * (0.65 + 0.35 * n.y);
    light += coral * (heat * 0.42 + contact * vBounce * 0.24);
    gl_FragColor = vec4((diffuse + light) * vDetail.x, 1.0);
    #include <colorspace_fragment>
  }
`;class f extends n{pads=Array.from({length:5},()=>new l);palm=new l;constructor(){super({vertexShader:c,fragmentShader:s}),this.uniforms={stone:{value:new t},coral:{value:new t},pads:{value:this.pads},palm:{value:this.palm},contact:{value:0}}}theme(e,o){const a=(i,r)=>new t(e.getPropertyValue(i).trim()||r);this.uniforms.stone.value.copy(a("--text",o?"#222326":"#e8e6df")).lerp(a("--panel",o?"#fafafa":"#222529"),o?.085:.33).multiply(new t("#fffaf1")),this.uniforms.coral.value.copy(a("--accent","#ff6439")).lerp(new t("#ff5029"),.65)}pose(e,o){this.uniforms.contact.value=o?1:0,this.palm.lerpVectors(e[0],e[9],.58);for(let a=0;a<5;a++){const i=4+4*a;this.pads[a].lerpVectors(e[i],e[i-1],.38)}}}export{f as H};
