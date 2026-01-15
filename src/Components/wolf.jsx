import React, {useEffect, useRef} from 'react'
import * as THREE from "three"
import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls ,useGLTF, useTexture, useAnimations} from '@react-three/drei'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from "gsap/ScrollTrigger"

const Wolf = () =>{
  
  gsap.registerPlugin(useGSAP())
  gsap.registerPlugin(ScrollTrigger)
  
  
  { /* useThree ek aacessable hook hai jis se hum camera scene light etc access kar sakte hai*/}
  {/*ye sirf Canvas ke andar use sakta hai */}

 useThree(({ camera, scene, gl }) => {
    camera.position.z = 1.5
    gl.toneMapping = THREE.ReinhardToneMapping
    gl.outputColorSpace = THREE.SRGBColorSpace
  })
  
  const model = useGLTF("./Models/dog.drc.glb")
  
  const { actions } = useAnimations(model.animations, model.scene)
  
  useEffect(()=> {
    actions["Take 001"].play()
  },[actions])
  
  const [ normalMap ] = (useTexture(["/dog_normals.jpg"])).map(texture =>{
      texture.flipY = false
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
    })
  
  const [ branchNormalMap, branchMap ] = (useTexture(["/branch_normals.jpg", "/branches_diffuse.jpeg"])).map(texture =>{
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
    })
  
  const [ 
    mat1,
    mat2,
    mat3,
    mat4,
    mat5,
    mat6,
    mat7,
    mat8,
    mat9,
    mat10,
    mat11,
    mat12,
    mat13,
    mat14,
    mat15,
    mat16,
    mat17,
    mat18,
    mat19,
    mat20,
    ] = (useTexture([
    "/Matcaps/mat-1.png",
    "/Matcaps/mat-2.png",
    "/Matcaps/mat-3.png",
    "/Matcaps/mat-4.png",
    "/Matcaps/mat-5.png",
    "/Matcaps/mat-6.png",
    "/Matcaps/mat-7.png",
    "/Matcaps/mat-8.png",
    "/Matcaps/mat-9.png",
    "/Matcaps/mat-10.png",
    "/Matcaps/mat-11.png",
    "/Matcaps/mat-12.png",
    "/Matcaps/mat-13.png",
    "/Matcaps/mat-14.png",
    "/Matcaps/mat-15.png",
    "/Matcaps/mat-16.png",
    "/Matcaps/mat-17.png",
    "/Matcaps/mat-18.png",
    "/Matcaps/mat-19.png",
    "/Matcaps/mat-20.png"
    ])).map(texture =>{
      texture.flipY = false
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
    })
  
  const dogMaterial = new THREE.MeshMatcapMaterial({
        normalMap: normalMap,
        matcap: mat2
      })
  
  const material = useRef({
    uMatcap1: {value: mat15},
    uMatcap2: {value: mat2},
    uProgress: {value: 1.0}
  })
  
  
  const branchMaterial = new THREE.MeshMatcapMaterial({
    normalMap: branchNormalMap,
    map: branchMap
  })
  
  function onBeforeCompile(shader){
    shader.uniforms.uMatcapTexture1 = material.current.uMatcap1
   shader.uniforms.uMatcapTexture2 = material.current.uMatcap2
  shader.uniforms.uProgress = material.current.uProgress

  // Store reference to shader uniforms for GSAP animation

   shader.fragmentShader = shader.fragmentShader.replace(
  "void main() {",
 `
  uniform sampler2D uMatcapTexture1;
 uniform sampler2D uMatcapTexture2;
 uniform float uProgress;

 void main() {
 `
 )

 shader.fragmentShader = shader.fragmentShader.replace(
    "vec4 matcapColor = texture2D( matcap, uv );",
    `
  vec4 matcapColor1 = texture2D( uMatcapTexture1, uv );
  vec4 matcapColor2 = texture2D( uMatcapTexture2, uv );
 float transitionFactor  = 0.2;
  
 float progress = smoothstep(uProgress - transitionFactor,uProgress, (vViewPosition.x+vViewPosition.y)*0.5 + 0.5);

  vec4 matcapColor = mix(matcapColor2, matcapColor1, progress );
  `
 )
  }
  dogMaterial.onBeforeCompile = onBeforeCompile
  
  model.scene.traverse((child)=>{
    if(child.name.includes("DOG")){
      child.material = dogMaterial
    }else{
      child.material = branchMaterial
    }
  }) 
  
  const wolfModel = useRef(model)
  
  useGSAP(()=>{
    const tl = gsap.timeline({
      scrollTrigger:{
        trigger: "#section-1",
        endTrigger: "#section-4",
        markers: false,
        scrub: true,
        start: "top top",
        end: "bottom bottom"
      }
    })
    
    tl.to(wolfModel.current.scene.position, {
      z: -1
    })
    tl.to(wolfModel.current.scene.position, {
      z: -0.8
    },"one")
    tl.to(wolfModel.current.scene.rotation, {
      x: Math.PI/12
    },"one")
    tl.to(wolfModel.current.scene.position, {
      z: 0.5,
      x: -0.15
    },"two")
    tl.to(wolfModel.current.scene.rotation, {
      y: -Math.PI/1.5
    },"two")
    
    
  },[])
  
  useEffect(() =>{
    document.querySelector(`.tittle[img-tittle="tommorowland"]`).addEventListener("mouseenter",()=>{
      
      material.current.uMatcap1.value = mat19
      
      gsap.to(material.current.uProgress,{
        value: 0.0,
        duration: 0.5,
        onComplete: () =>{
          material.current.uMatcap2.value = material.current.uMatcap1.value
          material.current.uProgress.value = 1.0
        }
      })
    })
    
    document.querySelector(`.tittle[img-tittle="navy-pier"]`).addEventListener("mouseenter",()=>{
      
      material.current.uMatcap1.value = mat8
      
      gsap.to(material.current.uProgress,{
        value: 0.0,
        duration: 0.5,
        onComplete: () =>{
          material.current.uMatcap2.value = material.current.uMatcap1.value
          material.current.uProgress.value = 1.0
        }
      })
    })
    
    document.querySelector(`.tittle[img-tittle="msi-chicago"]`).addEventListener("mouseenter",()=>{
      
      material.current.uMatcap1.value = mat9
      
      gsap.to(material.current.uProgress,{
        value: 0.0,
        duration: 0.5,
        onComplete: () =>{
          material.current.uMatcap2.value = material.current.uMatcap1.value
          material.current.uProgress.value = 1.0
        }
      })
    })
    
    document.querySelector(`.tittle[img-tittle="phone"]`).addEventListener("mouseenter",()=>{
      
      material.current.uMatcap1.value = mat12
      
      gsap.to(material.current.uProgress,{
        value: 0.0,
        duration: 0.5,
        onComplete: () =>{
          material.current.uMatcap2.value = material.current.uMatcap1.value
          material.current.uProgress.value = 1.0
        }
      })
    })
    
    document.querySelector(`.tittle[img-tittle="kikk"]`).addEventListener("mouseenter",()=>{
      
      material.current.uMatcap1.value = mat10
      
      gsap.to(material.current.uProgress,{
        value: 0.0,
        duration: 0.5,
        onComplete: () =>{
          material.current.uMatcap2.value = material.current.uMatcap1.value
          material.current.uProgress.value = 1.0
        }
      })
    })
    
    document.querySelector(`.tittle[img-tittle="kennedy"]`).addEventListener("mouseenter",()=>{
      
      material.current.uMatcap1.value = mat8
      
      gsap.to(material.current.uProgress,{
        value: 0.0,
        duration: 0.5,
        onComplete: () =>{
          material.current.uMatcap2.value = material.current.uMatcap1.value
          material.current.uProgress.value = 1.0
        }
      })
    })
    
    document.querySelector(`.tittle[img-tittle="opera"]`).addEventListener("mouseenter",()=>{
      
      material.current.uMatcap1.value = mat13
      
      gsap.to(material.current.uProgress,{
        value: 0.0,
        duration: 0.5,
        onComplete: () =>{
          material.current.uMatcap2.value = material.current.uMatcap1.value
          material.current.uProgress.value = 1.0
        }
      })
    })
    
    document.querySelector(".tittles").addEventListener("mouseleave",()=>{
      
      material.current.uMatcap1.value = mat2
      
      gsap.to(material.current.uProgress,{
        value: 0.0,
        duration: 0.5,
        onComplete: () =>{
          material.current.uMatcap2.value = material.current.uMatcap1.value
          material.current.uProgress.value = 1.0
        }
      })
    })

  },[])
  
  return(
  <>
    
      <primitive object={model.scene} position={[0.2,-0.5,0.2]} rotation={[0,Math.PI/3.3,0]}/>
      <directionalLight position={[0,5,5]} color={0xffffff} intensity={10} />
      {/*}<OrbitControls />*/}
  </>
    )
}
export default Wolf;