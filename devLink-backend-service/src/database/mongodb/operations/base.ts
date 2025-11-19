import getCreateInstance from "./create";
import getDeleteInstance from "./delete";
import getSelectInstance from "./select";
import getUpdateInstance from "./update";

class MongoCrud {
  public async getCreate() {
    return getCreateInstance();
  }

  public async getSelect() {
    return getSelectInstance();
  }

  public async getUpdate() {
    return getUpdateInstance();
  }

  public async getDelete() {
    return getDeleteInstance();
  }
}

const getMongoCrud = (): MongoCrud => {
  return new MongoCrud();
};

export default getMongoCrud;
