export const products = [
  { id:'p1', sku:'ELC-0042', name:'Wireless Headphones Pro', category:'Electronics', stock:34, capacity:200, location:'A-12-03', barcode:'8901234567890', unitCost:89.99, supplier:'AudioTech Ltd', lastRestocked:'2026-07-18', status:'low', reorderPoint:50 },
  { id:'p2', sku:'ELC-0107', name:'USB-C Charging Cable 2m', category:'Electronics', stock:412, capacity:500, location:'A-08-01', barcode:'8901234567891', unitCost:12.49, supplier:'CableWorks Co', lastRestocked:'2026-07-25', status:'ok', reorderPoint:100 },
  { id:'p3', sku:'HOM-0023', name:'Stainless Steel Water Bottle', category:'Home & Garden', stock:6, capacity:150, location:'C-04-07', barcode:'8901234567892', unitCost:24.00, supplier:'HydroLife Inc', lastRestocked:'2026-07-01', status:'critical', reorderPoint:30 },
  { id:'p4', sku:'SPT-0088', name:'Yoga Mat Premium 6mm', category:'Sports', stock:78, capacity:100, location:'D-02-11', barcode:'8901234567893', unitCost:35.00, supplier:'FitGear Corp', lastRestocked:'2026-07-20', status:'ok', reorderPoint:20 },
  { id:'p5', sku:'ELC-0201', name:'Bluetooth Speaker Compact', category:'Electronics', stock:11, capacity:80, location:'A-15-02', barcode:'8901234567894', unitCost:54.99, supplier:'SoundWave Ltd', lastRestocked:'2026-06-30', status:'low', reorderPoint:20 },
  { id:'p6', sku:'CLT-0055', name:'Merino Wool Beanie', category:'Clothing', stock:289, capacity:300, location:'B-07-04', barcode:'8901234567895', unitCost:18.00, supplier:'WoolWorks NZ', lastRestocked:'2026-07-22', status:'overstock', reorderPoint:50 },
  { id:'p7', sku:'HOM-0101', name:'Bamboo Cutting Board Set', category:'Home & Garden', stock:44, capacity:120, location:'C-09-02', barcode:'8901234567896', unitCost:29.95, supplier:'EcoHome Supply', lastRestocked:'2026-07-14', status:'ok', reorderPoint:25 },
  { id:'p8', sku:'ELC-0099', name:'Smart LED Bulb 4-Pack', category:'Electronics', stock:3, capacity:200, location:'A-06-08', barcode:'8901234567897', unitCost:42.00, supplier:'LumiTech GmbH', lastRestocked:'2026-06-15', status:'critical', reorderPoint:40 },
  { id:'p9', sku:'SPT-0132', name:'Resistance Band Set', category:'Sports', stock:95, capacity:150, location:'D-05-03', barcode:'8901234567898', unitCost:22.50, supplier:'FitGear Corp', lastRestocked:'2026-07-27', status:'ok', reorderPoint:30 },
  { id:'p10', sku:'CLT-0078', name:'Waterproof Hiking Jacket', category:'Clothing', stock:16, capacity:60, location:'B-12-06', barcode:'8901234567899', unitCost:129.00, supplier:'TrailBlaze Co', lastRestocked:'2026-07-10', status:'low', reorderPoint:20 },
  { id:'p11', sku:'HOM-0045', name:'Ceramic Plant Pot Set', category:'Home & Garden', stock:62, capacity:80, location:'C-11-01', barcode:'8901234567800', unitCost:19.99, supplier:'GreenThumb Co', lastRestocked:'2026-07-23', status:'ok', reorderPoint:15 },
  { id:'p12', sku:'ELC-0314', name:'Mechanical Keyboard TKL', category:'Electronics', stock:22, capacity:50, location:'A-18-04', barcode:'8901234567801', unitCost:149.00, supplier:'KeyCraft Labs', lastRestocked:'2026-07-05', status:'ok', reorderPoint:10 },
]

export const orders = [
  { id:'ORD-8841', customer:'Apex Retail Group', items:3, skus:['ELC-0042','ELC-0107'], status:'pending', priority:'critical', created:'2026-08-03T06:14:00Z', dueBy:'2026-08-03T12:00:00Z', assignedTo:'Marcus Chen', weight:'2.4 kg', destination:'Chicago, IL' },
  { id:'ORD-8842', customer:'Blue Ridge Sports', items:8, skus:['SPT-0088','SPT-0132'], status:'pending', priority:'high', created:'2026-08-03T06:30:00Z', dueBy:'2026-08-03T14:00:00Z', assignedTo:'Sarah Okafor', weight:'6.1 kg', destination:'Denver, CO' },
  { id:'ORD-8835', customer:'HomeStyle Direct', items:5, skus:['HOM-0023','HOM-0101'], status:'picking', priority:'high', created:'2026-08-03T04:50:00Z', dueBy:'2026-08-03T11:00:00Z', assignedTo:'Devon Park', weight:'3.8 kg', destination:'Austin, TX' },
  { id:'ORD-8836', customer:'Summit Outdoor Co', items:12, skus:['CLT-0078','SPT-0088'], status:'picking', priority:'medium', created:'2026-08-03T05:10:00Z', dueBy:'2026-08-03T16:00:00Z', assignedTo:'Marcus Chen', weight:'9.2 kg', destination:'Portland, OR' },
  { id:'ORD-8829', customer:'TechHub Distribution', items:20, skus:['ELC-0099','ELC-0201'], status:'packing', priority:'critical', created:'2026-08-03T03:00:00Z', dueBy:'2026-08-03T09:00:00Z', assignedTo:'Yuki Tanaka', weight:'11.4 kg', destination:'San Francisco, CA' },
  { id:'ORD-8830', customer:'Greenfield Markets', items:6, skus:['HOM-0045','HOM-0101'], status:'packing', priority:'medium', created:'2026-08-03T03:45:00Z', dueBy:'2026-08-03T13:00:00Z', assignedTo:'Layla Brooks', weight:'4.2 kg', destination:'Seattle, WA' },
  { id:'ORD-8818', customer:'Nordic Apparel Ltd', items:30, skus:['CLT-0055','CLT-0078'], status:'shipped', priority:'high', created:'2026-08-02T14:00:00Z', dueBy:'2026-08-03T08:00:00Z', assignedTo:'Devon Park', weight:'14.0 kg', destination:'Minneapolis, MN' },
  { id:'ORD-8819', customer:'FitLife Pro', items:14, skus:['SPT-0132','SPT-0088'], status:'shipped', priority:'medium', created:'2026-08-02T15:30:00Z', dueBy:'2026-08-04T17:00:00Z', assignedTo:'Sarah Okafor', weight:'7.6 kg', destination:'Phoenix, AZ' },
  { id:'ORD-8820', customer:'ClearPath Electronics', items:9, skus:['ELC-0314','ELC-0107'], status:'shipped', priority:'low', created:'2026-08-02T16:00:00Z', dueBy:'2026-08-05T17:00:00Z', assignedTo:'Yuki Tanaka', weight:'5.9 kg', destination:'Boston, MA' },
  { id:'ORD-8801', customer:'Westgate Wholesale', items:4, skus:['ELC-0042'], status:'returned', priority:'low', created:'2026-07-30T10:00:00Z', dueBy:'2026-08-01T17:00:00Z', assignedTo:'Layla Brooks', weight:'2.1 kg', destination:'Nashville, TN' },
  { id:'ORD-8803', customer:'Pacific Coast Trading', items:7, skus:['HOM-0023','HOM-0045'], status:'returned', priority:'medium', created:'2026-07-29T09:00:00Z', dueBy:'2026-07-31T17:00:00Z', assignedTo:'Marcus Chen', weight:'3.4 kg', destination:'Los Angeles, CA' },
]

export const employees = [
  { id:'e1', name:'Marcus Chen', role:'Senior Picker', avatar:'MC', shift:'morning', tasksCompleted:18, tasksTotal:22, accuracy:98.4, ordersProcessed:47, status:'active', zone:'Zone A–B' },
  { id:'e2', name:'Sarah Okafor', role:'Packer', avatar:'SO', shift:'morning', tasksCompleted:14, tasksTotal:16, accuracy:99.1, ordersProcessed:32, status:'active', zone:'Zone C' },
  { id:'e3', name:'Devon Park', role:'Picker', avatar:'DP', shift:'morning', tasksCompleted:11, tasksTotal:20, accuracy:97.0, ordersProcessed:28, status:'break', zone:'Zone D' },
  { id:'e4', name:'Yuki Tanaka', role:'Lead Packer', avatar:'YT', shift:'afternoon', tasksCompleted:6, tasksTotal:24, accuracy:99.7, ordersProcessed:61, status:'active', zone:'Zone A' },
  { id:'e5', name:'Layla Brooks', role:'Receiver', avatar:'LB', shift:'morning', tasksCompleted:9, tasksTotal:12, accuracy:96.5, ordersProcessed:19, status:'active', zone:'Receiving Dock' },
  { id:'e6', name:'Raj Patel', role:'Picker', avatar:'RP', shift:'afternoon', tasksCompleted:0, tasksTotal:18, accuracy:97.8, ordersProcessed:38, status:'off', zone:'Zone B–C' },
  { id:'e7', name:'Amara Diallo', role:'Supervisor', avatar:'AD', shift:'morning', tasksCompleted:5, tasksTotal:8, accuracy:100.0, ordersProcessed:0, status:'active', zone:'All Zones' },
]

export const shiftSchedule = {
  e1:[true,true,true,true,true,false,false],
  e2:[true,true,false,true,true,true,false],
  e3:[true,true,true,false,true,false,false],
  e4:[false,true,true,true,true,false,true],
  e5:[true,false,true,true,true,false,false],
  e6:[false,true,true,true,false,true,false],
  e7:[true,true,true,true,true,false,false],
}

export const shelfZones = [
  { id:'recv', label:'Receiving', x:2,y:2,w:8,h:4, occupancy:60, category:'Inbound', items:['Pending receiving 12 pallets'] },
  { id:'A1', label:'A-01–05', x:2,y:8,w:6,h:5, occupancy:88, category:'Electronics', items:['ELC-0107','ELC-0099'] },
  { id:'A2', label:'A-06–10', x:10,y:8,w:6,h:5, occupancy:72, category:'Electronics', items:['ELC-0042','ELC-0201'] },
  { id:'A3', label:'A-11–18', x:18,y:8,w:7,h:5, occupancy:45, category:'Electronics', items:['ELC-0314'] },
  { id:'B1', label:'B-01–06', x:2,y:16,w:6,h:5, occupancy:95, category:'Clothing', items:['CLT-0055'] },
  { id:'B2', label:'B-07–12', x:10,y:16,w:6,h:5, occupancy:40, category:'Clothing', items:['CLT-0078'] },
  { id:'C1', label:'C-01–06', x:2,y:24,w:6,h:5, occupancy:20, category:'Home & Garden', items:['HOM-0023'] },
  { id:'C2', label:'C-07–12', x:10,y:24,w:6,h:5, occupancy:65, category:'Home & Garden', items:['HOM-0101','HOM-0045'] },
  { id:'D1', label:'D-01–06', x:18,y:16,w:7,h:5, occupancy:78, category:'Sports', items:['SPT-0088','SPT-0132'] },
  { id:'D2', label:'D-07–12', x:18,y:24,w:7,h:5, occupancy:30, category:'Sports', items:[] },
  { id:'cold', label:'Cold Storage', x:27,y:8,w:5,h:5, occupancy:50, category:'Cold Chain', temperature:'4°C', items:[] },
  { id:'ship', label:'Shipping Dock', x:27,y:16,w:5,h:13, occupancy:70, category:'Outbound', items:['ORD-8818','ORD-8819','ORD-8820'] },
  { id:'returns', label:'Returns', x:27,y:2,w:5,h:4, occupancy:35, category:'Returns', items:['ORD-8801','ORD-8803'] },
]

// Mock content for the new Reports page
export const reports = [
  { id:'r1', name:'Weekly Inventory Snapshot', type:'Inventory', generated:'2026-08-03', size:'214 KB', format:'PDF' },
  { id:'r2', name:'Order Fulfillment Summary — Jul 2026', type:'Orders', generated:'2026-08-01', size:'188 KB', format:'CSV' },
  { id:'r3', name:'Staff Productivity Review — Jul 2026', type:'Employees', generated:'2026-08-01', size:'96 KB', format:'PDF' },
  { id:'r4', name:'Warehouse Utilization Trend — Q3', type:'Warehouse', generated:'2026-07-28', size:'302 KB', format:'PDF' },
  { id:'r5', name:'SLA Breach Log — Jul 2026', type:'Orders', generated:'2026-07-31', size:'54 KB', format:'CSV' },
  { id:'r6', name:'Supplier Restock Lead-Time Audit', type:'Inventory', generated:'2026-07-20', size:'128 KB', format:'PDF' },
]
