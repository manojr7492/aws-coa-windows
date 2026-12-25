# SubAnswer

The answer to one sub-question of a task plan or one part of a compound question.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | Identifier of the sub-question or part. | 
**question** | **str** | The sub-question or part as it was asked. | 
**answer** | **str** | The answer, or a one-line note when it could not be answered. | [optional] 
**tier** | **float** | The tier that answered, when a single tier did. | [optional] 
**execution_mode** | **str** | \&quot;standard\&quot; or \&quot;deep-reasoning\&quot;, as in &#x60;executionMode&#x60;. | [optional] 
**citations** | [**List[Citation]**](Citation.md) | The citations for this answer. | [optional] 
**partial** | **bool** | Whether this answer is incomplete or missing. | [optional] 

## Example

```python
from coa_data_layer_server.models.sub_answer import SubAnswer

# TODO update the JSON string below
json = "{}"
# create an instance of SubAnswer from a JSON string
sub_answer_instance = SubAnswer.from_json(json)
# print the JSON string representation of the object
print(SubAnswer.to_json())

# convert the object into a dict
sub_answer_dict = sub_answer_instance.to_dict()
# create an instance of SubAnswer from a dict
sub_answer_from_dict = SubAnswer.from_dict(sub_answer_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


