import * as THREE from 'three';

/**
 * CurvedPlaneGeometry - 将平面几何体弯曲为圆柱片段
 * 用于3D消费记录圆柱的表面贴图，形成建筑感的几何缝隙
 */
export class CurvedPlaneGeometry extends THREE.BufferGeometry {
  constructor(
    width: number,
    height: number,
    radius: number,
    segments: number = 32
  ) {
    super();

    // 创建基础平面几何体
    const geometry = new THREE.PlaneGeometry(width, height, segments, 1);
    const posAttribute = geometry.attributes.position;
    const vertex = new THREE.Vector3();

    // 遍历所有顶点，将平面映射到圆柱面
    for (let i = 0; i < posAttribute.count; i++) {
      vertex.fromBufferAttribute(posAttribute, i);

      // 根据圆柱半径和当前顶点的 x 坐标计算夹角
      const angle = vertex.x / radius;

      // 将顶点映射到弯曲后的柱面坐标
      vertex.x = radius * Math.sin(angle);
      vertex.z = radius * Math.cos(angle) - radius;
      // vertex.y 保持不变

      // 回写修改后的顶点
      posAttribute.setXYZ(i, vertex.x, vertex.y, vertex.z);
    }

    posAttribute.needsUpdate = true;
    geometry.computeVertexNormals();

    // 合并几何体属性到当前实例
    this.copy(geometry);
  }
}
