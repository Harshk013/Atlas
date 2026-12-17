import * as runtime from "@prisma/client/runtime/client";
const config = {
    "previewFeatures": [],
    "clientVersion": "7.10.1",
    "engineVersion": "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8",
    "activeProvider": "postgresql",
    "inlineSchema": "generator client {\n  provider = \"prisma-client\"\n  output   = \"../src/generated/prisma\"\n}\n\ndatasource db {\n  provider = \"postgresql\"\n}\n\nenum TaskStatus {\n  PENDING\n  RUNNING\n  COMPLETED\n  FAILED\n}\n\nmodel Task {\n  id     String     @id @default(uuid()) @db.Uuid\n  type   String\n  status TaskStatus @default(PENDING)\n\n  input  Json\n  output Json?\n  error  String? @db.Text\n\n  createdAt  DateTime  @default(now()) @map(\"created_at\") @db.Timestamptz(3)\n  startedAt  DateTime? @map(\"started_at\") @db.Timestamptz(3)\n  finishedAt DateTime? @map(\"finished_at\") @db.Timestamptz(3)\n\n  @@index([status, createdAt, id])\n  @@map(\"tasks\")\n}\n",
    "runtimeDataModel": {
        "models": {},
        "enums": {},
        "types": {}
    },
    "parameterizationSchema": {
        "strings": [],
        "graph": ""
    }
};
config.runtimeDataModel = JSON.parse("{\"models\":{\"Task\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"type\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"status\",\"kind\":\"enum\",\"type\":\"TaskStatus\"},{\"name\":\"input\",\"kind\":\"scalar\",\"type\":\"Json\"},{\"name\":\"output\",\"kind\":\"scalar\",\"type\":\"Json\"},{\"name\":\"error\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\",\"dbName\":\"created_at\"},{\"name\":\"startedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\",\"dbName\":\"started_at\"},{\"name\":\"finishedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\",\"dbName\":\"finished_at\"}],\"dbName\":\"tasks\",\"schema\":null}},\"enums\":{},\"types\":{}}");
config.parameterizationSchema = {
    strings: JSON.parse("[\"where\",\"Task.findUnique\",\"Task.findUniqueOrThrow\",\"orderBy\",\"cursor\",\"Task.findFirst\",\"Task.findFirstOrThrow\",\"Task.findMany\",\"data\",\"Task.createOne\",\"Task.createMany\",\"Task.createManyAndReturn\",\"Task.updateOne\",\"Task.updateMany\",\"Task.updateManyAndReturn\",\"create\",\"update\",\"Task.upsertOne\",\"Task.deleteOne\",\"Task.deleteMany\",\"having\",\"_count\",\"_min\",\"_max\",\"Task.groupBy\",\"Task.aggregate\",\"AND\",\"OR\",\"NOT\",\"id\",\"type\",\"TaskStatus\",\"status\",\"input\",\"output\",\"error\",\"createdAt\",\"startedAt\",\"finishedAt\",\"equals\",\"in\",\"notIn\",\"lt\",\"lte\",\"gt\",\"gte\",\"not\",\"contains\",\"startsWith\",\"endsWith\",\"string_contains\",\"string_starts_with\",\"string_ends_with\",\"array_starts_with\",\"array_ends_with\",\"array_contains\",\"set\"]"),
    graph: "RAkQDBoAADIAMBsAAAQAEBwAADIAMB0BAAAAAR4BADQAISAAADUgIiEAADYAICIAADcAICMBADgAISRAADkAISVAADoAISZAADoAIQEAAAABACABAAAAAQAgDBoAADIAMBsAAAQAEBwAADIAMB0BADMAIR4BADQAISAAADUgIiEAADYAICIAADcAICMBADgAISRAADkAISVAADoAISZAADoAIQQiAAA8ACAjAAA8ACAlAAA8ACAmAAA8ACADAAAABAAgAwAABQAwBAAAAQAgAwAAAAQAIAMAAAUAMAQAAAEAIAMAAAAEACADAAAFADAEAAABACAJHQEAAAABHgEAAAABIAAAACACIYAAAAABIoAAAAABIwEAAAABJEAAAAABJUAAAAABJkAAAAABAQgAAAkAIAkdAQAAAAEeAQAAAAEgAAAAIAIhgAAAAAEigAAAAAEjAQAAAAEkQAAAAAElQAAAAAEmQAAAAAEBCAAACwAwAQgAAAsAMAkdAQBAACEeAQBAACEgAABBICIhgAAAAAEigAAAAAEjAQBCACEkQABDACElQABEACEmQABEACECAAAAAQAgCAAADgAgCR0BAEAAIR4BAEAAISAAAEEgIiGAAAAAASKAAAAAASMBAEIAISRAAEMAISVAAEQAISZAAEQAIQIAAAAEACAIAAAQACACAAAABAAgCAAAEAAgAwAAAAEAIA8AAAkAIBAAAA4AIAEAAAABACABAAAABAAgBxUAAD0AIBYAAD8AIBcAAD4AICIAADwAICMAADwAICUAADwAICYAADwAIAwaAAAaADAbAAAXABAcAAAaADAdAQAbACEeAQAcACEgAAAdICIhAAAeACAiAAAfACAjAQAgACEkQAAhACElQAAiACEmQAAiACEDAAAABAAgAwAAFgAwFAAAFwAgAwAAAAQAIAMAAAUAMAQAAAEAIAwaAAAaADAbAAAXABAcAAAaADAdAQAbACEeAQAcACEgAAAdICIhAAAeACAiAAAfACAjAQAgACEkQAAhACElQAAiACEmQAAiACELFQAAJwAgFgAAMAAgFwAAMAAgJwEAAAABKAEAAAAEKQEAAAAEKgEAAAABKwEAAAABLAEAAAABLQEAAAABLgEAMQAhDhUAACcAIBYAADAAIBcAADAAICcBAAAAASgBAAAABCkBAAAABCoBAAAAASsBAAAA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"
};
async function decodeBase64AsWasm(wasmBase64) {
    const { Buffer } = await import('node:buffer');
    const wasmArray = Buffer.from(wasmBase64, 'base64');
    return new WebAssembly.Module(wasmArray);
}
config.compilerWasm = {
    getRuntime: async () => await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.mjs"),
    getQueryCompilerWasmModule: async () => {
        const { wasm } = await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.wasm-base64.mjs");
        return await decodeBase64AsWasm(wasm);
    },
    importName: "./query_compiler_fast_bg.js"
};
export function getPrismaClientClass() {
    return runtime.getPrismaClient(config);
}
//# sourceMappingURL=class.js.map