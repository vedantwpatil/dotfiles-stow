// shortcut: minimal macOS clangd CUDA stubs covering core runtime/device APIs, upgrade to real Linux cuda-toolkit headers or OrbStack clangd if using Thrust/cuBLAS/cooperative_groups
#pragma once

#include <stddef.h>

#define __global__ __attribute__((global))
#define __device__ __attribute__((device))
#define __host__ __attribute__((host))
#define __shared__ __attribute__((shared))
#define __constant__ __attribute__((constant))
#define __managed__ __attribute__((managed))
#define __forceinline__ __attribute__((always_inline)) inline
#define __noinline__ __attribute__((noinline))

struct uint2 { unsigned int x, y; };
struct uint3 { unsigned int x, y, z; };
struct uint4 { unsigned int x, y, z, w; };
struct int2 { int x, y; };
struct int3 { int x, y, z; };
struct int4 { int x, y, z, w; };
struct float2 { float x, y; };
struct float3 { float x, y, z; };
struct float4 { float x, y, z, w; };
struct double2 { double x, y; };

struct dim3 {
  unsigned int x, y, z;
  __host__ __device__ constexpr dim3(unsigned int vx = 1, unsigned int vy = 1, unsigned int vz = 1)
      : x(vx), y(vy), z(vz) {}
  __host__ __device__ constexpr dim3(uint3 v) : x(v.x), y(v.y), z(v.z) {}
};

__host__ __device__ inline float2 make_float2(float x, float y) { return {x, y}; }
__host__ __device__ inline float3 make_float3(float x, float y, float z) { return {x, y, z}; }
__host__ __device__ inline float4 make_float4(float x, float y, float z, float w) { return {x, y, z, w}; }
__host__ __device__ inline int2 make_int2(int x, int y) { return {x, y}; }
__host__ __device__ inline int3 make_int3(int x, int y, int z) { return {x, y, z}; }
__host__ __device__ inline int4 make_int4(int x, int y, int z, int w) { return {x, y, z, w}; }
__host__ __device__ inline uint2 make_uint2(unsigned int x, unsigned int y) { return {x, y}; }
__host__ __device__ inline uint3 make_uint3(unsigned int x, unsigned int y, unsigned int z) { return {x, y, z}; }
__host__ __device__ inline uint4 make_uint4(unsigned int x, unsigned int y, unsigned int z, unsigned int w) {
  return {x, y, z, w};
}

__device__ extern const uint3 threadIdx, blockIdx;
__device__ extern const dim3 blockDim, gridDim;
__device__ extern const int warpSize;

typedef enum cudaError {
  cudaSuccess = 0,
  cudaErrorInvalidValue = 1,
  cudaErrorMemoryAllocation = 2,
  cudaErrorInitializationError = 3,
  cudaErrorLaunchFailure = 719,
  cudaErrorInvalidDevice = 101,
  cudaErrorUnknown = 999
} cudaError_t;

enum cudaMemcpyKind {
  cudaMemcpyHostToHost = 0,
  cudaMemcpyHostToDevice = 1,
  cudaMemcpyDeviceToHost = 2,
  cudaMemcpyDeviceToDevice = 3,
  cudaMemcpyDefault = 4
};

typedef struct CUstream_st *cudaStream_t;
typedef struct CUevent_st *cudaEvent_t;

struct cudaDeviceProp {
  char name[256];
  size_t totalGlobalMem;
  size_t sharedMemPerBlock;
  int regsPerBlock;
  int warpSize;
  size_t memPitch;
  int maxThreadsPerBlock;
  int maxThreadsDim[3];
  int maxGridSize[3];
  int clockRate;
  size_t totalConstMem;
  int major;
  int minor;
  int multiProcessorCount;
};

extern "C" {
  cudaError_t cudaConfigureCall(dim3 gridDim, dim3 blockDim, size_t sharedMem = 0, cudaStream_t stream = 0);
  int __cudaPushCallConfiguration(dim3 gridDim, dim3 blockDim, size_t sharedMem = 0, cudaStream_t stream = 0);
  cudaError_t cudaMalloc(void **devPtr, size_t size);
  cudaError_t cudaMallocManaged(void **devPtr, size_t size, unsigned int flags = 1);
  cudaError_t cudaMallocHost(void **ptr, size_t size);
  cudaError_t cudaFree(void *devPtr);
  cudaError_t cudaFreeHost(void *ptr);
  cudaError_t cudaMemcpy(void *dst, const void *src, size_t count, enum cudaMemcpyKind kind);
  cudaError_t cudaMemcpyAsync(void *dst, const void *src, size_t count, enum cudaMemcpyKind kind,
                              cudaStream_t stream = 0);
  cudaError_t cudaMemset(void *devPtr, int value, size_t count);
  cudaError_t cudaMemsetAsync(void *devPtr, int value, size_t count, cudaStream_t stream = 0);
  cudaError_t cudaDeviceSynchronize(void);
  cudaError_t cudaDeviceReset(void);
  cudaError_t cudaGetLastError(void);
  cudaError_t cudaPeekAtLastError(void);
  const char *cudaGetErrorString(cudaError_t error);
  const char *cudaGetErrorName(cudaError_t error);
  cudaError_t cudaGetDeviceCount(int *count);
  cudaError_t cudaSetDevice(int device);
  cudaError_t cudaGetDevice(int *device);
  cudaError_t cudaGetDeviceProperties(struct cudaDeviceProp *prop, int device);
  cudaError_t cudaEventCreate(cudaEvent_t *event);
  cudaError_t cudaEventDestroy(cudaEvent_t event);
  cudaError_t cudaEventRecord(cudaEvent_t event, cudaStream_t stream = 0);
  cudaError_t cudaEventSynchronize(cudaEvent_t event);
  cudaError_t cudaEventElapsedTime(float *ms, cudaEvent_t start, cudaEvent_t end);
  cudaError_t cudaStreamCreate(cudaStream_t *pStream);
  cudaError_t cudaStreamDestroy(cudaStream_t stream);
  cudaError_t cudaStreamSynchronize(cudaStream_t stream);

  __device__ int printf(const char *fmt, ...);
  __device__ void __syncthreads(void);
  __device__ void __syncwarp(unsigned mask = 0xffffffffu);
  __device__ void __threadfence(void);
  __device__ void __threadfence_block(void);
  __device__ unsigned __activemask(void);
  __device__ unsigned __ballot_sync(unsigned mask, int predicate);
  __device__ int __any_sync(unsigned mask, int predicate);
  __device__ int __all_sync(unsigned mask, int predicate);
}

template <class T>
static inline cudaError_t cudaMalloc(T **devPtr, size_t size) {
  return cudaMalloc((void **)devPtr, size);
}

template <class T>
static inline cudaError_t cudaMallocManaged(T **devPtr, size_t size, unsigned int flags = 1) {
  return cudaMallocManaged((void **)devPtr, size, flags);
}

template <class T>
static inline cudaError_t cudaMallocHost(T **ptr, size_t size) {
  return cudaMallocHost((void **)ptr, size);
}

__device__ int atomicAdd(int *address, int val);
__device__ unsigned int atomicAdd(unsigned int *address, unsigned int val);
__device__ unsigned long long int atomicAdd(unsigned long long int *address, unsigned long long int val);
__device__ float atomicAdd(float *address, float val);
__device__ double atomicAdd(double *address, double val);

__device__ int atomicSub(int *address, int val);
__device__ unsigned int atomicSub(unsigned int *address, unsigned int val);

__device__ int atomicMin(int *address, int val);
__device__ unsigned int atomicMin(unsigned int *address, unsigned int val);
__device__ unsigned long long int atomicMin(unsigned long long int *address, unsigned long long int val);

__device__ int atomicMax(int *address, int val);
__device__ unsigned int atomicMax(unsigned int *address, unsigned int val);
__device__ unsigned long long int atomicMax(unsigned long long int *address, unsigned long long int val);

__device__ int atomicExch(int *address, int val);
__device__ unsigned int atomicExch(unsigned int *address, unsigned int val);
__device__ unsigned long long int atomicExch(unsigned long long int *address, unsigned long long int val);
__device__ float atomicExch(float *address, float val);

__device__ int atomicCAS(int *address, int compare, int val);
__device__ unsigned int atomicCAS(unsigned int *address, unsigned int compare, unsigned int val);
__device__ unsigned long long int atomicCAS(unsigned long long int *address, unsigned long long int compare,
                                            unsigned long long int val);

__device__ float sqrtf(float x);
__device__ float rsqrtf(float x);
__device__ float fabsf(float x);
__device__ float expf(float x);
__device__ float logf(float x);
__device__ float powf(float x, float y);
__device__ float sinf(float x);
__device__ float cosf(float x);
__device__ float tanhf(float x);
__device__ float fmaxf(float x, float y);
__device__ float fminf(float x, float y);
__device__ float fmaf(float x, float y, float z);
__device__ float ceilf(float x);
__device__ float floorf(float x);

template <class T> __device__ T __shfl_sync(unsigned mask, T var, int srcLane, int width = 32);
template <class T> __device__ T __shfl_up_sync(unsigned mask, T var, unsigned delta, int width = 32);
template <class T> __device__ T __shfl_down_sync(unsigned mask, T var, unsigned delta, int width = 32);
template <class T> __device__ T __shfl_xor_sync(unsigned mask, T var, int laneMask, int width = 32);
