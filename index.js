class DisjointSet {
  constructor(vertices) {
    this.parent = {};
    this.rank = {};

    for (let v of vertices) {
      this.parent[v] = v;
      this.rank[v] = 0;
    }
  }

  find(v) {
    if (this.parent[v] !== v) {
      this.parent[v] = this.find(this.parent[v]); // path compression
    }
    return this.parent[v];
  }

  union(v1, v2) {
    const root1 = this.find(v1);
    const root2 = this.find(v2);

    if (root1 === root2) return false;

    if (this.rank[root1] < this.rank[root2]) {
      this.parent[root1] = root2;
    } else if (this.rank[root1] > this.rank[root2]) {
      this.parent[root2] = root1;
    } else {
      this.parent[root2] = root1;
      this.rank[root1]++;
    }
    return true;
  }
}

function kruskalMST(vertices, edges) {
  const ds = new DisjointSet(vertices);
  const sortedEdges = [...edges].sort((a, b) => a.weight - b.weight);

  const mst = [];
  let totalCost = 0;

  for (let edge of sortedEdges) {
    if (ds.union(edge.from, edge.to)) {
      mst.push(edge);
      totalCost += edge.weight;
    }
  }

  return { mst, totalCost };
}


const result = kruskalMST(vertices, edges);

console.log("Selected connections (edges):");
result.mst.forEach(e =>
  console.log(`${e.from} -- ${e.to} : ${e.weight}`)
);

console.log("Total cost:", result.totalCost);

