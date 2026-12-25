# TaskPlan

The sub-questions a multi-step question was split into.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**task_id** | **str** | Identifier of the task, also recorded in the route log. | 
**sub_questions** | [**List[SubQuestion]**](SubQuestion.md) | The sub-questions, in dependency order. | 

## Example

```python
from coa_data_layer_server.models.task_plan import TaskPlan

# TODO update the JSON string below
json = "{}"
# create an instance of TaskPlan from a JSON string
task_plan_instance = TaskPlan.from_json(json)
# print the JSON string representation of the object
print(TaskPlan.to_json())

# convert the object into a dict
task_plan_dict = task_plan_instance.to_dict()
# create an instance of TaskPlan from a dict
task_plan_from_dict = TaskPlan.from_dict(task_plan_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


