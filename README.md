# Savya Sanchi Sharma

<img src="./assets/arch-profile-header.svg" alt="Terminal typewriter banner for low-level GPU inference and computer vision in C++ and Rust" width="100%">

I build GPU inference runtimes and systems software in C++ and Rust. My open-source work focuses on GPU execution, device memory, and making software run efficiently across hardware backends. I study Data Science and Artificial Intelligence at IIIT Dharwad.

[LinkedIn](https://linkedin.com/in/savya-sanchi-sharma-001a3b288) · [GitHub repositories](https://github.com/SavyaSanchi-Sharma?tab=repositories) · [X](https://x.com/coffeendcompile)

## 3D Contribution Tower

<img src="./profile-3d-contrib/profile-arch-terminal.svg" alt="Arch Linux terminal with a 3D GitHub contribution calendar and activity radar, including pull request reviews" width="100%">

## Tech stack

<img src="./assets/arch-tech-stack.svg" alt="Languages: C, C++, Rust, Python, Bash. GPU: CUDA, cuDNN, cuBLAS, HIP, ROCm, OpenMP. Inference and vision: OpenCV DNN, ONNX, PyTorch, OpenCV, NumPy. Low-level: CUDA Graphs, SIMD, RISC-V RVV, LLVM. Toolchain: Arch Linux, CMake, Git, Docker, Kubernetes. Backend: Axum, Tokio, Actix, FastAPI, PostgreSQL." width="100%">

## OpenCV 5.1.0

### GPU inference and runtime

- **CUDA execution and device memory.** Moved the new DNN engine’s CUDA backend to UMat device buffers, added explicit host/device transfers, and documented allocator constraints. [Device buffers](https://github.com/opencv/opencv/pull/29807) · [Transfers](https://github.com/opencv/opencv/pull/30259) · [Allocator docs](https://github.com/opencv/opencv/pull/29764)
- **cuDNN JIT and ResNet.** Added cuDNN Graph API support with runtime-compiled engines, then extended CUDA operator coverage to run ResNet fully on the GPU. [cuDNN JIT](https://github.com/opencv/opencv/pull/29658) · [ResNet](https://github.com/opencv/opencv/pull/30415)
- **Transformer inference and CUDA Graphs.** Added CUDA executors for attention, normalization, and other transformer ops, plus CUDA Graph capture and replay for static input shapes. [CUDA implementation](https://github.com/opencv/opencv/pull/30439) · [Regression data](https://github.com/opencv/opencv_extra/pull/1448)
- **AlexNet ONNX memory reduction.** Released initializers as soon as they were copied and removed overlapping model lifetimes in the test harness. The regression test returned on 32-bit targets with about **600 MiB peak live heap** in an ASan build. [AlexNet memory change](https://github.com/opencv/opencv/pull/29732)

### Graph optimization and ONNX

- **Backend-agnostic fusion.** Added a chain-fusion pass and vectorized fused per-channel scale and shift. The initial fusion PR measured **2.27× on MPHand** and **1.96× on EfficientNet** against its 5.x baseline. [Chain fusion](https://github.com/opencv/opencv/pull/29656) · [Vectorized scale and shift](https://github.com/opencv/opencv/pull/30273)
- **ONNX import and constant folding.** Deduplicated equal constants and identical nodes, folded Shape for static inputs, and fixed DynamicQuantizeLinear, zero-length TopK, and blocked-layout broadcasting. The deduplication PR measured **1.39× faster RAFT inference** versus 5.0.0 on a Ryzen 9 9950X. [Deduplication](https://github.com/opencv/opencv/pull/30276) · [Shape folding](https://github.com/opencv/opencv/pull/30065) · [Quantization](https://github.com/opencv/opencv/pull/29386) · [TopK and broadcasting](https://github.com/opencv/opencv/pull/30285)
- **Recurrent inference.** Optimized ONNX LSTM input projections, gate evaluation, and recurrence. [LSTM2](https://github.com/opencv/opencv/pull/30309)
- **Importer maintenance.** Removed the TensorFlow importer and updated the companion repositories. [Core](https://github.com/opencv/opencv/pull/29474) · [Test data](https://github.com/opencv/opencv_extra/pull/1390) · [Contrib](https://github.com/opencv/opencv_contrib/pull/4171)

### Rendering, video, and calibration

- **3D Gaussian splatting.** Added trained-scene loading and depth-sorted, alpha-blended rendering in OpenCV’s 3D toolkit. [Gaussian Splat Renderer](https://github.com/opencv/opencv/pull/29729)
- **Video I/O.** Added camera enumeration and VideoWriter controls for bitrate, CRF, preset, GOP size, and pixel format. [Camera enumeration](https://github.com/opencv/opencv/pull/29843) · [Encoder controls](https://github.com/opencv/opencv/pull/30064)
- **Camera calibration.** Made Schur-complement accumulation deterministic, enabled float64 points, and improved fisheye validation and documentation. [Deterministic solver](https://github.com/opencv/opencv/pull/30175) · [Float64 input](https://github.com/opencv/opencv/pull/30176) · [Fisheye validation](https://github.com/opencv/opencv/pull/30173) · [Documentation](https://github.com/opencv/opencv/pull/30174)

[OpenCV 5.1.0 release notes](https://github.com/opencv/opencv/wiki/OpenCV-Change-Logs#version510)

### Merged after 5.1.0

- **AMD GPU backend.** Added ROCm 10 detection and a loadable HIP backend for OpenCV’s non-CPU HAL, with kernels for flip, transpose, setTo, and convertTo. [ROCm 10 and HIP](https://github.com/opencv/opencv/pull/30925)
- **RISC-V vector HAL.** Fixed masked min/max handling when the mask selects no values and added regression tests. [RVV minMaxIdx](https://github.com/opencv/opencv/pull/31342)

## Selected projects

| Project | Focus |
| --- | --- |
| [Parallel Vehicle Routing](https://github.com/SavyaSanchi-Sharma/Effective-Parrallelism-of-the-Vehicle-Routing-Problem-with-cuda-and-openmp) | Five implementations of the same algorithm across sequential, OpenMP, CUDA, and hybrid CPU–GPU execution. |
| [Industrial Inspection System](https://github.com/SavyaSanchi-Sharma/AI-Powered-Industrial-Inspection-System) | Rust-coordinated camera pipelines for anomaly detection, dimensional measurement, and assembly verification. |
| [Speech Recognition on FPGA](https://github.com/SavyaSanchi-Sharma/Speech-Recognition-on-FPGA) | Audio preparation and MFCC feature extraction for keyword recognition on the Cora Z7. |

