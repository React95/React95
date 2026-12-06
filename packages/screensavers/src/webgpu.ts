/// <reference types="@webgpu/types" />

type Presenter = {
  draw: (source: HTMLCanvasElement) => void;
  close: () => void;
};

const shader = `
  @group(0) @binding(0) var frame: texture_2d<f32>;

  @vertex fn vertex(@builtin(vertex_index) n: u32) -> @builtin(position) vec4f {
    let points = array(vec2f(-1, -1), vec2f(3, -1), vec2f(-1, 3));
    return vec4f(points[n], 0, 1);
  }

  @fragment fn fragment(@builtin(position) p: vec4f) -> @location(0) vec4f {
    return textureLoad(frame, vec2i(p.xy), 0);
  }`;

export async function createWebGPU(
  canvas: HTMLCanvasElement,
  signal: AbortSignal,
  onLost: () => void,
): Promise<Presenter | undefined> {
  const gpu = navigator.gpu;
  const adapter = await gpu?.requestAdapter({ powerPreference: 'low-power' });
  if (!gpu || !adapter || signal.aborted) return;
  const context = canvas.getContext('webgpu');
  if (!context) return;
  const device = await adapter.requestDevice();
  try {
    const format = gpu.getPreferredCanvasFormat();
    const module = device.createShaderModule({ code: shader });
    const pipeline = await device.createRenderPipelineAsync({
      layout: 'auto',
      vertex: { module, entryPoint: 'vertex' },
      fragment: { module, entryPoint: 'fragment', targets: [{ format }] },
    });
    if (signal.aborted) {
      device.destroy();
      return;
    }
    context.configure({ device, format, alphaMode: 'opaque' });
    let texture: GPUTexture | undefined;
    let bindings: GPUBindGroup;
    let closed = false;
    const reportLost = () => {
      if (!closed) onLost();
    };
    void device.lost.then(reportLost);
    device.addEventListener('uncapturederror', reportLost);
    return {
      draw(source) {
        const { width, height } = source;
        if (!texture || texture.width !== width || texture.height !== height) {
          canvas.width = width;
          canvas.height = height;
          texture?.destroy();
          texture = device.createTexture({
            size: [width, height],
            format: 'rgba8unorm',
            usage:
              GPUTextureUsage.COPY_DST |
              GPUTextureUsage.TEXTURE_BINDING |
              GPUTextureUsage.RENDER_ATTACHMENT,
          });
          bindings = device.createBindGroup({
            layout: pipeline.getBindGroupLayout(0),
            entries: [{ binding: 0, resource: texture.createView() }],
          });
        }
        device.queue.copyExternalImageToTexture({ source }, { texture }, [
          width,
          height,
        ]);
        const commands = device.createCommandEncoder();
        const pass = commands.beginRenderPass({
          colorAttachments: [
            {
              view: context.getCurrentTexture().createView(),
              loadOp: 'clear',
              storeOp: 'store',
            },
          ],
        });
        pass.setPipeline(pipeline);
        pass.setBindGroup(0, bindings);
        pass.draw(3);
        pass.end();
        device.queue.submit([commands.finish()]);
      },
      close() {
        closed = true;
        device.removeEventListener('uncapturederror', reportLost);
        texture?.destroy();
        context.unconfigure();
        device.destroy();
      },
    };
  } catch (error) {
    device.destroy();
    throw error;
  }
}
