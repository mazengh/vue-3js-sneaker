<script>
import { markRaw } from 'vue';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import EventBus from '@/event-bus';

export default {
  name: 'orbit-controls',
  props: {
    camera: {
      type: Object,
      required: true,
    },
    domElement: {
      type: HTMLCanvasElement,
      required: true,
    },
  },
  data() {
    return {
      controls: null,
    };
  },
  mounted() {
    this.controls = markRaw(new OrbitControls(this.camera, this.domElement));
    this.controls.update();
    this.controls.addEventListener('change', this.render);
  },
  beforeDestroy() {
    this.controls.dispose();
  },
  methods: {
    render() {
      EventBus.$emit('render');
    },
  },
  render() {
    return null;
  },
};
</script>
