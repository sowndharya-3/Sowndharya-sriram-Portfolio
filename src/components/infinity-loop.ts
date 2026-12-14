// One instanced strip per section of a continuous figure-eight tube.
// The two strands cross at different depths, so the inside edges stay visible on tilt.
const vertex = `#version 300 es
uniform vec3 pose;
out vec3 normal;
out vec3 point;
const float tau = 6.2831853;

mat2 turn(float angle) {
  float c = cos(angle), s = sin(angle);
  return mat2(c, s, -s, c);
}
vec3 rotate(vec3 p) {
  p.yz = turn(pose.x) * p.yz;
  p.xz = turn(pose.y) * p.xz;
  p.xy = turn(pose.z) * p.xy;
  return p;
}
void main() {
  float t = float(gl_InstanceID + gl_VertexID % 2) * tau / 192.;
  float a = float(gl_VertexID / 2) * tau / 32.;
  vec3 centre = vec3(114.*cos(t), 50.*sin(2.*t), 46.*sin(t));
  vec3 tangent = normalize(vec3(-114.*sin(t), 100.*cos(2.*t), 46.*cos(t)));
  vec3 side = normalize(cross(tangent, vec3(0,0,1)));
  vec3 up = cross(side, tangent);
  vec2 twist = turn(t+.3) * vec2(1,0);
  vec3 u = side*twist.x + up*twist.y;
  vec3 v = up*twist.x - side*twist.y;
  vec3 p = centre + 21.*cos(a)*u + 15.*sin(a)*v;
  point = rotate(p);
  normal = rotate(normalize(15.*cos(a)*u + 21.*sin(a)*v));
  float w = 1. - point.z / 610.;
  gl_Position = vec4(point.x/230., (point.y+4.)/112., -point.z/240., w);
}`;

// Sapphire lacquer under two large studio lights, with a bright rim and
// soft contact shading on the back strand where the two loops overlap.
const fragment = `#version 300 es
precision highp float;
in vec3 normal;
in vec3 point;
out vec4 color;
void main() {
  vec3 n = normalize(normal);
  vec3 eye = normalize(vec3(0,0,610) - point);
  vec3 r = reflect(-eye, n);
  float facing = max(0., dot(eye, n));
  float diffuse = .5 + .5*dot(n, normalize(vec3(-.55, .78, .4)));
  vec3 blue = mix(vec3(.018,.078,.24), vec3(.09,.38,.92), smoothstep(.1,1.,diffuse));
  blue += vec3(.12,.19,.14) * smoothstep(-.7,.9,r.y);
  float highlight = dot(r, normalize(vec3(-.35,.81,.48)));
  blue += vec3(.71,.78,.79) * pow(max(0.,highlight), 13.);
  float stripe = abs(dot(r,normalize(vec3(.24,.92,-.31))) - .6);
  blue += vec3(.34,.43,.46)*(1.-smoothstep(.0,.095,stripe))*smoothstep(-.6,.6,r.z);
  blue += vec3(.13,.27,.55)*pow(max(0.,dot(r,normalize(vec3(.8,-.58,.1)))),8.);
  float fresnel = pow(1.-facing, 3.);
  blue = mix(blue,vec3(.61,.82,1.),fresnel*.8);
  float shadow = (1.-smoothstep(2.,59.,length(point.xy))) * (1.-smoothstep(-35.,15.,point.z));
  color = vec4(blue * (1.-shadow*.65), 1.);
}`;

export function createLoop(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  });
  if (!gl) return null;
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) continue;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  const pose = gl.getUniformLocation(program, 'pose');
  let frame = 0,
    last = 0,
    time = 0;
  let x = 0,
    y = 0,
    targetX = 0,
    targetY = 0;
  const draw = () => {
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform3f(
      pose,
      0.07 * Math.sin(time * 0.83) + y * 0.5,
      -0.16 + 0.14 * Math.cos(time * 0.6) + x * 0.68,
      0.17 + 0.045 * Math.sin(time * 0.88),
    );
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 66, 192);
  };
  function tick(now: number) {
    frame = requestAnimationFrame(tick);
    if (now - last < 32) return;
    time += Math.min(50, now - last) / 1000;
    last = now;
    x += (targetX - x) * 0.12;
    y += (targetY - y) * 0.12;
    draw();
  }
  function lost() {
    cancelAnimationFrame(frame);
    delete canvas.dataset.painted;
  }
  canvas.addEventListener('webglcontextlost', lost);
  return {
    tilt(dx: number, dy: number) {
      targetX = dx;
      targetY = dy;
    },
    animate(active: boolean) {
      cancelAnimationFrame(frame);
      if (gl.isContextLost()) return;
      if (active) frame = requestAnimationFrame(tick);
      else {
        targetX = targetY = x = y = time = 0;
      }
      draw();
      canvas.dataset.painted = 'true';
    },
    dispose() {
      canvas.removeEventListener('webglcontextlost', lost);
      lost();
      gl.deleteProgram(program);
    },
  };
}
