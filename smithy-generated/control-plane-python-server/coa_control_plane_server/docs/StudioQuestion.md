# StudioQuestion

A competency question of the namespace.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**question_id** | **str** | Question id. | 
**text** | **str** | The question. | 
**expectation** | **str** | What a good answer looks like. | [optional] 
**last_check** | [**StudioQuestionCheck**](StudioQuestionCheck.md) |  | [optional] 
**created_at** | **str** | When it was created. | [optional] 
**updated_at** | **str** | When it was last saved. | [optional] 
**updated_by** | **str** | Who saved it last. | [optional] 

## Example

```python
from coa_control_plane_server.models.studio_question import StudioQuestion

# TODO update the JSON string below
json = "{}"
# create an instance of StudioQuestion from a JSON string
studio_question_instance = StudioQuestion.from_json(json)
# print the JSON string representation of the object
print(StudioQuestion.to_json())

# convert the object into a dict
studio_question_dict = studio_question_instance.to_dict()
# create an instance of StudioQuestion from a dict
studio_question_from_dict = StudioQuestion.from_dict(studio_question_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


