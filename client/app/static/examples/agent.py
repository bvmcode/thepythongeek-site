"""Offline AgentScoop example. The CI logs, model, delays and usage are simulated."""

import argparse
import time

from langchain_core.language_models.chat_models import BaseChatModel
from langchain_core.messages import AIMessage, HumanMessage
from langchain_core.outputs import ChatGeneration, ChatResult
from langchain_core.runnables import chain
from langchain_core.tools import tool

LOGS = {
    "1842": "ModuleNotFoundError: No module named 'httpx' during pytest collection.",
    "1843": "passed. 86 tests passed.",
}


def fetch_build(build_id):
    time.sleep(0.18)
    build_id = "1843" if build_id == "latest" else build_id
    return {"id": build_id, "log": LOGS[build_id]}


@tool
def read_ci_log(build_id: str) -> str:
    """Read a CI log by build ID or 'latest'."""
    build = fetch_build(build_id)
    return f"Build #{build['id']} {build['log']}"


def log_tool_for(build_id: str, fetch_build):
    @tool
    def read_ci_log() -> str:
        """Read the CI log for the requested build."""
        build = fetch_build(build_id)
        if str(build["id"]) != build_id:
            raise ValueError(f"Expected #{build_id}, got #{build['id']}")
        return f"Build #{build_id}\n{build['log']}"

    return read_ci_log


class BuildAssistant(BaseChatModel):
    """Simulate a model that chooses 'latest' whenever the tool allows it."""

    chooses_build: bool

    @property
    def _llm_type(self):
        return "build-assistant"

    def _generate(self, messages, **kwargs):
        if len(messages) == 1:
            time.sleep(0.72)
            args = {"build_id": "latest"} if self.chooses_build else {}
            calls = [{"name": "read_ci_log", "args": args, "id": "log"}]
            usage = {"input_tokens": 76, "output_tokens": 20, "total_tokens": 96}
            reply = AIMessage(content="", tool_calls=calls, usage_metadata=usage)
        else:
            time.sleep(1.50)
            answer = "The build passed. All 86 tests are green."
            if "ModuleNotFoundError" in messages[-1].text:
                answer = "Pytest failed during collection because httpx was missing."
            usage = {"input_tokens": 112, "output_tokens": 16, "total_tokens": 128}
            reply = AIMessage(content=answer, usage_metadata=usage)
        return ChatResult(generations=[ChatGeneration(message=reply)])


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--build", choices=LOGS, default="1842")
    parser.add_argument("--fixed", action="store_true", help="Bind the requested build ID")
    args = parser.parse_args()
    lookup = log_tool_for(args.build, fetch_build) if args.fixed else read_ci_log
    assistant = BuildAssistant(chooses_build="build_id" in lookup.args)
    model = assistant.with_config(run_name="build-assistant")

    @chain
    def ci_triage(question: str) -> str:
        request = HumanMessage(content=question)
        plan = model.invoke([request])
        result = lookup.invoke(plan.tool_calls[0])
        return model.invoke([request, plan, result]).text

    print(ci_triage.invoke(f"Why did build #{args.build} fail?"))
