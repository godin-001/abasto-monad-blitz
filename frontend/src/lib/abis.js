export const medicationRegistryAbi = [
  {
    type: 'function',
    name: 'registerMedication',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'name', type: 'string' },
      { name: 'activeIngredient', type: 'string' },
    ],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    type: 'function',
    name: 'registerPresentation',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'medicationId', type: 'uint256' },
      { name: 'form', type: 'string' },
      { name: 'strength', type: 'string' },
      { name: 'packageDescription', type: 'string' },
    ],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    type: 'function',
    name: 'medicationCount',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    type: 'function',
    name: 'presentationCount',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    type: 'function',
    name: 'getMedication',
    stateMutability: 'view',
    inputs: [{ name: 'medicationId', type: 'uint256' }],
    outputs: [
      {
        components: [
          { name: 'id', type: 'uint256' },
          { name: 'name', type: 'string' },
          { name: 'activeIngredient', type: 'string' },
          { name: 'exists', type: 'bool' },
        ],
        name: '',
        type: 'tuple',
      },
    ],
  },
  {
    type: 'function',
    name: 'getPresentation',
    stateMutability: 'view',
    inputs: [{ name: 'presentationId', type: 'uint256' }],
    outputs: [
      {
        components: [
          { name: 'id', type: 'uint256' },
          { name: 'medicationId', type: 'uint256' },
          { name: 'form', type: 'string' },
          { name: 'strength', type: 'string' },
          { name: 'packageDescription', type: 'string' },
          { name: 'exists', type: 'bool' },
        ],
        name: '',
        type: 'tuple',
      },
    ],
  },
]

export const participantRegistryAbi = [
  {
    type: 'function',
    name: 'registerHospital',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'name', type: 'string' },
      { name: 'location', type: 'string' },
    ],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    type: 'function',
    name: 'registerSupplier',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'name', type: 'string' },
      { name: 'category', type: 'string' },
    ],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    type: 'function',
    name: 'hospitalCount',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    type: 'function',
    name: 'supplierCount',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    type: 'function',
    name: 'getHospital',
    stateMutability: 'view',
    inputs: [{ name: 'hospitalId', type: 'uint256' }],
    outputs: [
      {
        components: [
          { name: 'id', type: 'uint256' },
          { name: 'name', type: 'string' },
          { name: 'location', type: 'string' },
          { name: 'exists', type: 'bool' },
        ],
        name: '',
        type: 'tuple',
      },
    ],
  },
  {
    type: 'function',
    name: 'getSupplier',
    stateMutability: 'view',
    inputs: [{ name: 'supplierId', type: 'uint256' }],
    outputs: [
      {
        components: [
          { name: 'id', type: 'uint256' },
          { name: 'name', type: 'string' },
          { name: 'category', type: 'string' },
          { name: 'exists', type: 'bool' },
        ],
        name: '',
        type: 'tuple',
      },
    ],
  },
]

export const inventoryManagerAbi = [
  {
    type: 'function',
    name: 'recordInboundMovement',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'hospitalId', type: 'uint256' },
      { name: 'supplierId', type: 'uint256' },
      { name: 'presentationId', type: 'uint256' },
      { name: 'quantity', type: 'uint256' },
      { name: 'reference', type: 'string' },
    ],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    type: 'function',
    name: 'getInventory',
    stateMutability: 'view',
    inputs: [
      { name: 'hospitalId', type: 'uint256' },
      { name: 'presentationId', type: 'uint256' },
    ],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    type: 'function',
    name: 'movementCount',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    type: 'function',
    name: 'getMovement',
    stateMutability: 'view',
    inputs: [{ name: 'movementId', type: 'uint256' }],
    outputs: [
      {
        components: [
          { name: 'id', type: 'uint256' },
          { name: 'hospitalId', type: 'uint256' },
          { name: 'supplierId', type: 'uint256' },
          { name: 'presentationId', type: 'uint256' },
          { name: 'quantity', type: 'uint256' },
          { name: 'timestamp', type: 'uint256' },
          { name: 'movementType', type: 'string' },
          { name: 'reference', type: 'string' },
        ],
        name: '',
        type: 'tuple',
      },
    ],
  },
]
