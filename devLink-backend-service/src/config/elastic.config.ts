
import { getUserService } from "../service/user.service";
import { getEnvValue } from "../uitls/env.utils";

export const elasticConfiguration ={
    node : getEnvValue(`ELASTIC_URL`),
    transport:{
        requestParams:{
            headers:{
                "Content-Type":"application/json"
            }

        }
    }
}

